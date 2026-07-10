"use client";

import type {
  ConversationState,
  SessionEvaluation,
  TranscriptTurn,
} from "@conversa/contracts";
import { useCallback, useEffect, useRef, useState } from "react";
import { createRealtimeSession, evaluateSession } from "../lib/api";

type RealtimeEvent = Record<string, unknown> & { type?: string };

const connectionStates: ConversationState[] = [
  "creating-session",
  "connecting",
  "ready",
  "user-speaking",
  "ai-speaking",
  "recovering",
  "ending",
  "evaluating",
];

export function useVoiceSession() {
  const [state, setState] = useState<ConversationState>("idle");
  const [transcript, setTranscript] = useState<TranscriptTurn[]>([]);
  const [evaluation, setEvaluation] = useState<SessionEvaluation | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isMuted, setIsMuted] = useState(false);
  const [micLevel, setMicLevel] = useState(0);
  const [startedAt, setStartedAt] = useState<number | null>(null);
  const peerRef = useRef<RTCPeerConnection | null>(null);
  const channelRef = useRef<RTCDataChannel | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const meterFrameRef = useRef<number | null>(null);
  const transcriptRef = useRef<TranscriptTurn[]>([]);
  const assistantDraftRef = useRef<{ id: string; text: string } | null>(null);
  const endingRef = useRef(false);

  const replaceTranscript = useCallback((updater: (turns: TranscriptTurn[]) => TranscriptTurn[]) => {
    const next = updater(transcriptRef.current);
    transcriptRef.current = next;
    setTranscript(next);
  }, []);

  const addTurn = useCallback(
    (role: TranscriptTurn["role"], text: string, id = crypto.randomUUID()) => {
      const clean = text.trim();
      if (!clean) return;
      replaceTranscript((turns) => {
        if (turns.some((turn) => turn.id === id)) return turns;
        return [...turns, { id, role, text: clean, createdAt: new Date().toISOString() }];
      });
    },
    [replaceTranscript],
  );

  const stopMeter = useCallback(() => {
    if (meterFrameRef.current !== null) cancelAnimationFrame(meterFrameRef.current);
    meterFrameRef.current = null;
    void audioContextRef.current?.close();
    audioContextRef.current = null;
    setMicLevel(0);
  }, []);

  const startMeter = useCallback((stream: MediaStream) => {
    const context = new AudioContext();
    const analyser = context.createAnalyser();
    analyser.fftSize = 256;
    context.createMediaStreamSource(stream).connect(analyser);
    const values = new Uint8Array(analyser.frequencyBinCount);
    audioContextRef.current = context;

    const sample = () => {
      analyser.getByteFrequencyData(values);
      const average = values.reduce((sum, value) => sum + value, 0) / values.length;
      setMicLevel(Math.min(100, Math.round((average / 90) * 100)));
      meterFrameRef.current = requestAnimationFrame(sample);
    };
    sample();
  }, []);

  const closeMedia = useCallback(() => {
    channelRef.current?.close();
    peerRef.current?.close();
    streamRef.current?.getTracks().forEach((track) => track.stop());
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.srcObject = null;
    }
    stopMeter();
    channelRef.current = null;
    peerRef.current = null;
    streamRef.current = null;
    audioRef.current = null;
    setStartedAt(null);
    setIsMuted(false);
  }, [stopMeter]);

  const acquireMicrophone = useCallback(async () => {
    const current = streamRef.current;
    if (current?.getAudioTracks().some((track) => track.readyState === "live")) return current;
    const stream = await navigator.mediaDevices.getUserMedia({
      audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true },
    });
    streamRef.current = stream;
    startMeter(stream);
    return stream;
  }, [startMeter]);

  const prepareMicrophone = useCallback(async () => {
    setError(null);
    setState("requesting-permissions");
    try {
      await acquireMicrophone();
      setState("device-check");
      return true;
    } catch (caught) {
      const denied = caught instanceof DOMException && caught.name === "NotAllowedError";
      setError(
        denied
          ? "Microphone access was denied. Allow it in your browser settings, then try again."
          : "No working microphone was found. Check your device and browser settings.",
      );
      setState("error");
      return false;
    }
  }, [acquireMicrophone]);

  const handleEvent = useCallback(
    (event: RealtimeEvent) => {
      const type = event.type;
      if (type === "input_audio_buffer.speech_started") {
        setState("user-speaking");
      } else if (type === "input_audio_buffer.speech_stopped") {
        setState("ready");
      } else if (type === "response.created" || type === "response.output_audio.started") {
        setState("ai-speaking");
      } else if (type === "response.done") {
        assistantDraftRef.current = null;
        setState("ready");
      } else if (type === "conversation.item.input_audio_transcription.completed") {
        addTurn("user", String(event.transcript ?? ""), String(event.item_id ?? crypto.randomUUID()));
      } else if (
        type === "response.output_audio_transcript.delta" ||
        type === "response.audio_transcript.delta"
      ) {
        const id = String(event.item_id ?? event.response_id ?? "assistant-draft");
        const delta = String(event.delta ?? "");
        const current = assistantDraftRef.current;
        const text = current?.id === id ? current.text + delta : delta;
        assistantDraftRef.current = { id, text };
        replaceTranscript((turns) => {
          const turn: TranscriptTurn = {
            id,
            role: "assistant",
            text: text.trimStart(),
            createdAt: new Date().toISOString(),
          };
          const index = turns.findIndex((item) => item.id === id);
          return index < 0
            ? [...turns, turn]
            : turns.map((item, turnIndex) => (turnIndex === index ? turn : item));
        });
      } else if (type === "error") {
        const detail = event.error as { message?: string } | undefined;
        setError(detail?.message ?? "The live conversation encountered an error.");
        setState("recovering");
      }
    },
    [addTurn, replaceTranscript],
  );

  const start = useCallback(
    async (scenarioId: string, personaId: string) => {
      if (connectionStates.includes(state)) return false;
      endingRef.current = false;
      setError(null);
      setEvaluation(null);
      transcriptRef.current = [];
      setTranscript([]);
      assistantDraftRef.current = null;

      try {
        const stream = await acquireMicrophone();
        setState("creating-session");
        const credential = await createRealtimeSession(scenarioId, personaId);
        setState("connecting");
        const peer = new RTCPeerConnection();
        peerRef.current = peer;
        const audio = new Audio();
        audio.autoplay = true;
        audioRef.current = audio;
        peer.ontrack = (event) => {
          audio.srcObject = event.streams[0] ?? null;
        };
        peer.onconnectionstatechange = () => {
          if (["failed", "disconnected"].includes(peer.connectionState) && !endingRef.current) {
            setError("The voice connection was lost. Your transcript is still available.");
            setState("recovering");
          }
        };
        stream.getAudioTracks().forEach((track) => peer.addTrack(track, stream));

        const channel = peer.createDataChannel("oai-events");
        channelRef.current = channel;
        channel.addEventListener("message", (message) => {
          try {
            handleEvent(JSON.parse(message.data as string) as RealtimeEvent);
          } catch {
            // Ignore malformed provider events while preserving the active room.
          }
        });
        channel.addEventListener("open", () => {
          setState("ready");
          setStartedAt(Date.now());
          channel.send(
            JSON.stringify({
              type: "response.create",
              response: { instructions: "Begin the interview now with the configured opening question." },
            }),
          );
        });

        const offer = await peer.createOffer();
        await peer.setLocalDescription(offer);
        const answerResponse = await fetch("https://api.openai.com/v1/realtime/calls", {
          method: "POST",
          body: offer.sdp,
          headers: {
            Authorization: `Bearer ${credential.value}`,
            "Content-Type": "application/sdp",
          },
        });
        if (!answerResponse.ok) throw new Error("OpenAI could not establish the voice connection.");
        await peer.setRemoteDescription({ type: "answer", sdp: await answerResponse.text() });
        return true;
      } catch (caught) {
        closeMedia();
        setError(caught instanceof Error ? caught.message : "The voice session could not start.");
        setState("error");
        return false;
      }
    },
    [acquireMicrophone, closeMedia, handleEvent, state],
  );

  const toggleMute = useCallback(() => {
    const track = streamRef.current?.getAudioTracks()[0];
    if (!track) return;
    track.enabled = !track.enabled;
    setIsMuted(!track.enabled);
  }, []);

  const end = useCallback(
    async (scenarioId: string) => {
      if (endingRef.current) return;
      endingRef.current = true;
      setState("ending");
      closeMedia();
      const completedTranscript = transcriptRef.current.filter((turn) => turn.text.trim());
      if (!completedTranscript.some((turn) => turn.role === "user")) {
        setError("Speak at least once before requesting feedback.");
        setState("error");
        endingRef.current = false;
        return null;
      }
      setState("evaluating");
      try {
        const result = await evaluateSession(scenarioId, completedTranscript);
        setEvaluation(result);
        setState("complete");
        return result;
      } catch (caught) {
        setError(caught instanceof Error ? caught.message : "Feedback could not be generated.");
        setState("error");
        return null;
      } finally {
        endingRef.current = false;
      }
    },
    [closeMedia],
  );

  const reset = useCallback(() => {
    endingRef.current = true;
    closeMedia();
    transcriptRef.current = [];
    setTranscript([]);
    setEvaluation(null);
    setError(null);
    setState("idle");
    endingRef.current = false;
  }, [closeMedia]);

  useEffect(() => () => closeMedia(), [closeMedia]);

  return {
    state,
    transcript,
    evaluation,
    error,
    isMuted,
    micLevel,
    startedAt,
    prepareMicrophone,
    start,
    toggleMute,
    end,
    reset,
  };
}
