"use client";

import type {
  ConversationState,
  SessionEvaluation,
  TranscriptTurn,
} from "@conversa/contracts";
import { useCallback, useEffect, useRef, useState } from "react";
import { createRealtimeSession, evaluateSession } from "../lib/api";

type RealtimeEvent = Record<string, unknown> & { type?: string };

const activeStates: ConversationState[] = [
  "requesting-microphone",
  "connecting",
  "ready",
  "listening",
  "ai-speaking",
  "ending",
  "evaluating",
];

export function useVoiceSession() {
  const [state, setState] = useState<ConversationState>("idle");
  const [transcript, setTranscript] = useState<TranscriptTurn[]>([]);
  const [evaluation, setEvaluation] = useState<SessionEvaluation | null>(null);
  const [error, setError] = useState<string | null>(null);
  const peerRef = useRef<RTCPeerConnection | null>(null);
  const channelRef = useRef<RTCDataChannel | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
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

  const closeMedia = useCallback(() => {
    channelRef.current?.close();
    peerRef.current?.close();
    streamRef.current?.getTracks().forEach((track) => track.stop());
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.srcObject = null;
    }
    channelRef.current = null;
    peerRef.current = null;
    streamRef.current = null;
    audioRef.current = null;
  }, []);

  const handleEvent = useCallback(
    (event: RealtimeEvent) => {
      const type = event.type;
      if (type === "input_audio_buffer.speech_started") {
        setState("listening");
      } else if (type === "input_audio_buffer.speech_stopped") {
        setState("ready");
      } else if (type === "response.created" || type === "response.output_audio.started") {
        setState("ai-speaking");
      } else if (type === "response.done") {
        assistantDraftRef.current = null;
        setState("listening");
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
        setState("error");
      }
    },
    [addTurn, replaceTranscript],
  );

  const start = useCallback(
    async (scenarioId: string, personaId: string) => {
      if (activeStates.includes(state)) return;
      endingRef.current = false;
      setError(null);
      setEvaluation(null);
      transcriptRef.current = [];
      setTranscript([]);
      assistantDraftRef.current = null;
      setState("requesting-microphone");

      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true },
        });
        streamRef.current = stream;
        setState("connecting");

        const credential = await createRealtimeSession(scenarioId, personaId);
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
            setState("error");
          }
        };
        stream.getAudioTracks().forEach((track) => peer.addTrack(track, stream));

        const channel = peer.createDataChannel("oai-events");
        channelRef.current = channel;
        channel.addEventListener("message", (message) => {
          try {
            handleEvent(JSON.parse(message.data as string) as RealtimeEvent);
          } catch {
            // Ignore malformed provider events while preserving the active session.
          }
        });
        channel.addEventListener("open", () => {
          setState("ready");
          channel.send(
            JSON.stringify({
              type: "response.create",
              response: {
                instructions: "Begin the interview now with the configured opening question.",
              },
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
      } catch (caught) {
        closeMedia();
        const denied = caught instanceof DOMException && caught.name === "NotAllowedError";
        setError(
          denied
            ? "Microphone access was denied. Allow microphone access in your browser and try again."
            : caught instanceof Error
              ? caught.message
              : "The voice session could not start.",
        );
        setState("error");
      }
    },
    [closeMedia, handleEvent, state],
  );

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
        return;
      }
      setState("evaluating");
      try {
        const result = await evaluateSession(scenarioId, completedTranscript);
        setEvaluation(result);
        setState("complete");
      } catch (caught) {
        setError(caught instanceof Error ? caught.message : "Feedback could not be generated.");
        setState("error");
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

  return { state, transcript, evaluation, error, start, end, reset };
}
