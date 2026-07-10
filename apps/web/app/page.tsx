"use client";

import type { ConversationScenario } from "@conversa/contracts";
import { useEffect, useMemo, useRef, useState } from "react";
import { useVoiceSession } from "../hooks/use-voice-session";
import { getScenarios } from "../lib/api";

type Screen = "briefing" | "device" | "room" | "review";

const stateCopy = {
  idle: ["Not joined", "Complete the device check when you’re ready."],
  "requesting-permissions": ["Checking microphone", "Allow microphone access to continue."],
  "device-check": ["Microphone ready", "Your voice is registering. Join when you’re ready."],
  "creating-session": ["Preparing the room", "Applying the scenario and interviewer behavior."],
  connecting: ["Connecting", "Opening a secure voice connection…"],
  ready: ["Listening", "Take your time. The interviewer will follow your lead."],
  "user-speaking": ["You’re speaking", "The interviewer is listening."],
  "ai-speaking": ["Interviewer speaking", "You can interrupt naturally if you need to."],
  recovering: ["Connection interrupted", "Your transcript is preserved. End or try the room again."],
  ending: ["Ending meeting", "Closing microphone and audio…"],
  evaluating: ["Preparing review", "Looking for evidence and one useful next rep."],
  complete: ["Review ready", "Your session has ended."],
  error: ["Something needs attention", "Your progress on this screen is preserved."],
} as const;

function Icon({ name }: { name: "mic" | "camera" | "captions" | "end" | "arrow" }) {
  if (name === "mic") return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3Z"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3M9 21h6"/></svg>;
  if (name === "camera") return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h10a2 2 0 0 1 2 2v8H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2Z"/><path d="m16 11 5-3v8l-5-3"/></svg>;
  if (name === "captions") return <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="5" width="20" height="14" rx="3"/><path d="M10 10a3 3 0 1 0 0 4M19 10a3 3 0 1 0 0 4"/></svg>;
  if (name === "end") return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 14c5-4 11-4 16 0l-2 4-4-2v-3h-4v3l-4 2-2-4Z"/></svg>;
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M14 7l5 5-5 5"/></svg>;
}

function formatTime(seconds: number) {
  return `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;
}

export default function Home() {
  const [screen, setScreen] = useState<Screen>("briefing");
  const [scenarios, setScenarios] = useState<ConversationScenario[]>([]);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [personaId, setPersonaId] = useState("supportive");
  const [cameraEnabled, setCameraEnabled] = useState(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [captionsOpen, setCaptionsOpen] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [retryFocus, setRetryFocus] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const cameraStreamRef = useRef<MediaStream | null>(null);
  const {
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
  } = useVoiceSession();

  const scenario = scenarios[0];
  const persona = scenario?.personas.find((item) => item.id === personaId);
  const status = stateCopy[state];

  useEffect(() => {
    getScenarios()
      .then(setScenarios)
      .catch((caught: unknown) =>
        setLoadError(caught instanceof Error ? caught.message : "Practice situations could not be loaded."),
      );
  }, []);

  useEffect(() => {
    if (!startedAt) {
      setElapsed(0);
      return;
    }
    const tick = () => setElapsed(Math.floor((Date.now() - startedAt) / 1000));
    tick();
    const timer = window.setInterval(tick, 1000);
    return () => window.clearInterval(timer);
  }, [startedAt]);

  useEffect(() => {
    if (videoRef.current) videoRef.current.srcObject = cameraStreamRef.current;
  }, [cameraEnabled, screen]);

  useEffect(() => () => cameraStreamRef.current?.getTracks().forEach((track) => track.stop()), []);

  const candidateTurns = useMemo(
    () => transcript.filter((turn) => turn.role === "user").length,
    [transcript],
  );

  function stopCamera() {
    cameraStreamRef.current?.getTracks().forEach((track) => track.stop());
    cameraStreamRef.current = null;
    setCameraEnabled(false);
  }

  function leaveToBriefing() {
    stopCamera();
    reset();
    setScreen("briefing");
  }

  async function toggleCamera() {
    setCameraError(null);
    if (cameraEnabled) {
      stopCamera();
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
      cameraStreamRef.current = stream;
      setCameraEnabled(true);
    } catch {
      setCameraError("Camera unavailable. You can join without self-view.");
    }
  }

  async function openDeviceCheck() {
    setScreen("device");
    await prepareMicrophone();
  }

  async function joinRoom() {
    if (!scenario) return;
    setScreen("room");
    await start(scenario.id, personaId);
  }

  async function finishMeeting() {
    if (!scenario) return;
    const result = await end(scenario.id);
    if (result) {
      stopCamera();
      setScreen("review");
    }
  }

  async function retry() {
    if (!evaluation) return;
    setRetryFocus(evaluation.retryPlan.primaryFocus);
    reset();
    setScreen("device");
    await prepareMicrophone();
  }

  return (
    <main className={`app-shell screen-${screen}`}>
      <header className="app-header">
        <button className="wordmark" onClick={leaveToBriefing} aria-label="Conversa practice selection">
          <span className="brand-symbol">C</span><span>conversa</span>
        </button>
        <div className="header-context">
          {screen === "room" ? <><span className="live-dot" /> In meeting · {formatTime(elapsed)}</> : "Professional conversation practice"}
        </div>
      </header>

      {screen === "briefing" ? (
        <section className="briefing-layout">
          <aside className="practice-rail">
            <div className="rail-label">Practice situations</div>
            <button className="scenario-row selected" disabled={!scenario}>
              <span className="scenario-icon">TD</span>
              <span><strong>Technical decision</strong><small>Frontend interview · 8 min</small></span>
              <span className="row-arrow">→</span>
            </button>
            <div className="coming-soon">More situations unlock after the core room is validated.</div>
          </aside>

          <section className="briefing-main">
            {loadError ? <div className="notice error-notice">{loadError}</div> : null}
            {!scenario && !loadError ? <div className="loading">Preparing your situation…</div> : null}
            {scenario ? (
              <>
                <div className="breadcrumb">Practice room <span>/</span> {scenario.meetingType}</div>
                <div className="briefing-heading">
                  <div>
                    <span className="meeting-tag">{scenario.meetingType}</span>
                    <h1>{scenario.title}</h1>
                    <p>{scenario.description}</p>
                  </div>
                  <div className="duration-card"><strong>{scenario.briefing.approximateDurationMinutes}</strong><span>minutes</span></div>
                </div>

                {retryFocus ? <div className="retry-banner"><span>Your focus for this rep</span><strong>{retryFocus}</strong></div> : null}

                <div className="brief-grid">
                  <article>
                    <span className="detail-label">Your role</span>
                    <strong>{scenario.userRole}</strong>
                  </article>
                  <article>
                    <span className="detail-label">Interviewer role</span>
                    <strong>{scenario.aiRole}</strong>
                  </article>
                  <article className="objective-card">
                    <span className="detail-label">Your objective</span>
                    <p>{scenario.briefing.userObjective}</p>
                  </article>
                </div>

                <div className="interviewer-section">
                  <div className="section-heading"><div><span>Choose the room pressure</span><h2>Who are you meeting?</h2></div><small>Behavior stays controlled and repeatable.</small></div>
                  <div className="persona-grid">
                    {scenario.personas.map((item) => (
                      <label className={`persona-card ${personaId === item.id ? "selected" : ""}`} key={item.id}>
                        <input type="radio" name="persona" value={item.id} checked={personaId === item.id} onChange={() => setPersonaId(item.id)} />
                        <span className="portrait">{item.name.split(" ").map((part) => part[0]).join("")}</span>
                        <span className="persona-details">
                          <strong>{item.name}</strong>
                          <small>{item.professionalRole}</small>
                          <em>{item.id === "supportive" ? "Patient, room to recover" : item.id === "skeptical" ? "Evidence-seeking, persistent" : "Concise, redirects long answers"}</em>
                        </span>
                        <span className="selection-dot" />
                      </label>
                    ))}
                  </div>
                </div>

                <div className="briefing-action">
                  <div><strong>Ready to enter the room?</strong><span>You’ll check your microphone before joining.</span></div>
                  <button className="primary-action" onClick={() => void openDeviceCheck()}>Check devices <Icon name="arrow" /></button>
                </div>
              </>
            ) : null}
          </section>
        </section>
      ) : null}

      {screen === "device" ? (
        <section className="device-screen">
          <button className="back-link" onClick={leaveToBriefing}>← Back to briefing</button>
          <div className="device-heading"><span>Device check</span><h1>Look and sound ready.</h1><p>Self-view is optional and never analyzed. Your speech is processed by OpenAI and transcribed only to create feedback.</p></div>
          {retryFocus ? <div className="retry-banner compact"><span>Retry focus</span><strong>{retryFocus}</strong></div> : null}
          <div className="device-grid">
            <article className="preview-panel">
              <div className="video-preview">
                {cameraEnabled ? <video ref={videoRef} autoPlay muted playsInline /> : <div className="camera-off"><span>{"You".slice(0, 1)}</span><p>Self-view is off</p></div>}
                <span className="name-chip">You · {scenario?.userRole}</span>
              </div>
              {cameraError ? <p className="inline-error">{cameraError}</p> : null}
            </article>
            <article className="device-controls">
              <div className="device-status-row">
                <span className={`device-status-icon ${state === "device-check" ? "ready" : ""}`}><Icon name="mic" /></span>
                <div><strong>Microphone</strong><small>{error ?? status[1]}</small></div>
                <span className="status-pill">{state === "device-check" ? "Ready" : state === "requesting-permissions" ? "Checking" : "Needs attention"}</span>
              </div>
              <div className="meter" aria-label={`Microphone level ${micLevel}%`}><span style={{ width: `${Math.max(4, micLevel)}%` }} /></div>
              <div className="device-status-row">
                <span className={`device-status-icon ${cameraEnabled ? "ready" : ""}`}><Icon name="camera" /></span>
                <div><strong>Self-view</strong><small>Local preview only. No appearance analysis.</small></div>
                <button className="text-toggle" onClick={() => void toggleCamera()}>{cameraEnabled ? "Turn off" : "Enable"}</button>
              </div>
              <div className="privacy-note"><span>●</span><p><strong>Nothing is recording.</strong> Raw audio and video are not stored by Conversa.</p></div>
              {state === "error" ? <button className="secondary-action" onClick={() => void prepareMicrophone()}>Check microphone again</button> : null}
              <button className="primary-action join-action" disabled={state !== "device-check" || !scenario} onClick={() => void joinRoom()}>Join interview <Icon name="arrow" /></button>
            </article>
          </div>
        </section>
      ) : null}

      {screen === "room" ? (
        <section className="meeting-screen">
          <div className="meeting-topbar">
            <div><span className="meeting-tag">{scenario?.meetingType}</span><h1>{scenario?.title}</h1></div>
            <div className="meeting-status"><span className={`presence-dot state-${state}`} />{error ?? status[0]}</div>
          </div>
          <div className={`room-layout ${captionsOpen ? "captions-open" : ""}`}>
            <div className="participant-stage">
              <article className={`participant-tile interviewer-tile ${state === "ai-speaking" ? "speaking" : ""}`}>
                <div className="participant-presence">
                  <span className="presence-ring" /><span className="participant-avatar">{persona?.name.split(" ").map((part) => part[0]).join("")}</span>
                </div>
                <div className="tile-copy"><strong>{status[0]}</strong><span>{status[1]}</span></div>
                <div className="participant-label"><span>{persona?.name}</span><small>{persona?.professionalRole}</small></div>
              </article>
              <article className={`participant-tile self-tile ${cameraEnabled ? "camera-on" : ""}`}>
                {cameraEnabled ? <video ref={videoRef} autoPlay muted playsInline /> : <div className="self-placeholder">Y</div>}
                <div className="participant-label"><span>You</span><small>{isMuted ? "Muted" : state === "user-speaking" ? "Speaking" : "Candidate"}</small></div>
              </article>
            </div>
            {captionsOpen ? (
              <aside className="caption-drawer">
                <div className="drawer-head"><div><span>Live captions</span><small>{candidateTurns} candidate turns</small></div><button onClick={() => setCaptionsOpen(false)} aria-label="Close captions">×</button></div>
                <div className="caption-list">
                  {transcript.length ? transcript.map((turn) => <div className={`caption-turn ${turn.role}`} key={turn.id}><span>{turn.role === "user" ? "You" : persona?.name.split(" ")[0]}</span><p>{turn.text}</p></div>) : <p className="caption-empty">Captions appear after the first spoken turn.</p>}
                </div>
              </aside>
            ) : null}
          </div>
          <div className="meeting-controls" aria-label="Meeting controls">
            <div className="control-cluster">
              <button className={`round-control ${isMuted ? "off" : ""}`} onClick={toggleMute} aria-label={isMuted ? "Unmute microphone" : "Mute microphone"}><Icon name="mic" /><span>{isMuted ? "Unmute" : "Mute"}</span></button>
              <button className={`round-control ${!cameraEnabled ? "off" : ""}`} onClick={() => void toggleCamera()} aria-label={cameraEnabled ? "Hide self-view" : "Show self-view"}><Icon name="camera" /><span>{cameraEnabled ? "Hide view" : "Self-view"}</span></button>
              <button className={`round-control ${captionsOpen ? "active" : ""}`} onClick={() => setCaptionsOpen((open) => !open)} aria-label="Toggle live captions"><Icon name="captions" /><span>Captions</span></button>
            </div>
            <button className="end-control" disabled={state === "ending" || state === "evaluating"} onClick={() => void finishMeeting()}><Icon name="end" /> End session</button>
          </div>
        </section>
      ) : null}

      {screen === "review" && evaluation ? (
        <section className="review-screen">
          <div className="review-header">
            <div><span className="meeting-tag">Session review</span><h1>Your next rep starts here.</h1><p>{evaluation.overallSummary}</p></div>
            <div className="score-ring"><strong>{evaluation.overallScore}</strong><span>out of 5</span></div>
          </div>
          <div className="retry-plan">
            <span>One focus for your retry</span><h2>{evaluation.retryPlan.primaryFocus}</h2><p>{evaluation.retryPlan.instruction}</p><small>Success looks like: {evaluation.retryPlan.successSignal}</small>
            <button className="primary-action" onClick={() => void retry()}>Try again with this focus <Icon name="arrow" /></button>
          </div>
          <div className="review-columns">
            <article><span className="review-icon positive">+</span><h2>What worked</h2><ul>{evaluation.strengths.map((item) => <li key={item}>{item}</li>)}</ul></article>
            <article><span className="review-icon improve">↗</span><h2>Sharpen next</h2><ul>{evaluation.improvementAreas.map((item) => <li key={item}>{item}</li>)}</ul></article>
          </div>
          {evaluation.pivotalMoments.length ? <section className="moments"><div className="section-heading"><div><span>Transcript evidence</span><h2>Pivotal moments</h2></div></div>{evaluation.pivotalMoments.map((moment) => <article key={`${moment.transcriptTurnId}-${moment.title}`}><span>{moment.transcriptTurnId}</span><div><h3>{moment.title}</h3><p>{moment.explanation}</p>{moment.suggestedAlternative ? <blockquote>{moment.suggestedAlternative}</blockquote> : null}</div></article>)}</section> : null}
          <details className="rubric-details"><summary>Review all rubric evidence <span>＋</span></summary><div className="rubric-list">{evaluation.rubricResults.map((result) => <article key={result.rubricId}><div><strong>{result.rubricId.replaceAll("-", " ")}</strong><span>{result.score}/5</span></div>{result.evidence.map((evidence) => <p key={`${evidence.transcriptTurnId}-${evidence.excerpt}`}><b>{evidence.transcriptTurnId}</b> “{evidence.excerpt}” — {evidence.explanation}</p>)}<small>{result.feedback}</small></article>)}</div></details>
          <details className="review-transcript"><summary>Read the full transcript <span>{transcript.length} turns</span></summary><div>{transcript.map((turn) => <article key={turn.id}><span>{turn.role === "user" ? "You" : persona?.name}</span><p>{turn.text}</p></article>)}</div></details>
        </section>
      ) : null}
    </main>
  );
}
