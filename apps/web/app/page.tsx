"use client";

import type { ConversationScenario } from "@conversa/contracts";
import { useEffect, useMemo, useState } from "react";
import { useVoiceSession } from "../hooks/use-voice-session";
import { getScenarios } from "../lib/api";

const stateCopy = {
  idle: ["Ready when you are", "Choose an interviewer, then start when you can speak freely."],
  "requesting-microphone": ["Checking your microphone", "Your audio is used only for this live session."],
  connecting: ["Joining the interview", "Creating a secure voice connection…"],
  ready: ["You’re connected", "The interviewer is getting ready to speak."],
  listening: ["Listening", "Take your time. The interviewer will follow your lead."],
  "ai-speaking": ["Interviewer speaking", "You can interrupt naturally if you need to clarify."],
  ending: ["Ending the conversation", "Closing the microphone and voice connection…"],
  evaluating: ["Preparing your feedback", "Reviewing the conversation after the session."],
  complete: ["Practice complete", "Use one focused adjustment on your next attempt."],
  error: ["Something needs attention", "Your transcript is kept on this screen."],
} as const;

export default function Home() {
  const [scenarios, setScenarios] = useState<ConversationScenario[]>([]);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [personaId, setPersonaId] = useState("supportive");
  const { state, transcript, evaluation, error, start, end, reset } = useVoiceSession();
  const scenario = scenarios[0];
  const persona = scenario?.personas.find((item) => item.id === personaId);
  const active = ["requesting-microphone", "connecting", "ready", "listening", "ai-speaking"].includes(state);
  const status = stateCopy[state];

  useEffect(() => {
    getScenarios()
      .then(setScenarios)
      .catch((caught: unknown) =>
        setLoadError(caught instanceof Error ? caught.message : "Scenarios could not be loaded."),
      );
  }, []);

  const elapsedTurns = useMemo(
    () => transcript.filter((turn) => turn.role === "user").length,
    [transcript],
  );

  return (
    <main className="shell">
      <nav className="nav" aria-label="Primary">
        <a className="brand" href="#top" aria-label="Conversa home">
          <span className="brand-mark">C</span>
          <span>conversa</span>
        </a>
        <span className="nav-note">Interview practice, spoken</span>
      </nav>

      <section className="hero" id="top">
        <div className="eyebrow">Voice-first practice</div>
        <h1>Say it out loud.<br /><em>Get better at the moment.</em></h1>
        <p>
          Practice a real engineering interview with someone who listens, follows up,
          and responds like a specific person—not a scoring form.
        </p>
      </section>

      <section className="practice-grid" aria-label="Practice setup and conversation">
        <aside className="setup-card">
          <div className="section-label"><span>01</span> Your practice</div>
          {loadError ? <div className="error-box">{loadError}</div> : null}
          {scenario ? (
            <>
              <div className="scenario-kicker">Frontend engineering · Technical story</div>
              <h2>{scenario.title}</h2>
              <p className="muted">{scenario.description}</p>
              <div className="prompt-preview">
                <span>Opening question</span>
                “{scenario.openingPrompt}”
              </div>

              <fieldset disabled={active || state === "evaluating"}>
                <legend>Choose your interviewer</legend>
                <div className="persona-list">
                  {scenario.personas.map((item) => (
                    <label className={`persona ${personaId === item.id ? "selected" : ""}`} key={item.id}>
                      <input
                        type="radio"
                        name="persona"
                        value={item.id}
                        checked={personaId === item.id}
                        onChange={() => setPersonaId(item.id)}
                      />
                      <span className="avatar" aria-hidden="true">{item.name.split(" ").map((part) => part[0]).join("")}</span>
                      <span className="persona-copy">
                        <strong>{item.id === "time-pressured" ? "Time-pressured" : `${item.id[0]?.toUpperCase()}${item.id.slice(1)}`}</strong>
                        <small>{item.name} · {item.professionalRole}</small>
                      </span>
                      <span className="radio-dot" aria-hidden="true" />
                    </label>
                  ))}
                </div>
              </fieldset>
            </>
          ) : !loadError ? <div className="skeleton">Loading your practice…</div> : null}
        </aside>

        <section className={`session-card state-${state}`} aria-live="polite">
          <div className="session-head">
            <div>
              <div className="section-label"><span>02</span> Live room</div>
              <h2>{persona?.name ?? "Your interviewer"}</h2>
            </div>
            <div className="privacy"><span /> Audio isn’t stored</div>
          </div>

          <div className="presence">
            <div className="pulse-wrap" aria-hidden="true">
              <span className="pulse pulse-one" />
              <span className="pulse pulse-two" />
              <span className="presence-core">{persona?.name.split(" ").map((part) => part[0]).join("") ?? "AI"}</span>
            </div>
            <div className="status-copy">
              <span className="status-dot" />
              <strong>{status[0]}</strong>
              <p>{error ?? status[1]}</p>
            </div>
          </div>

          <div className="transcript" aria-label="Conversation transcript">
            <div className="transcript-head">
              <span>Conversation</span>
              {elapsedTurns > 0 ? <span>{elapsedTurns} candidate {elapsedTurns === 1 ? "turn" : "turns"}</span> : null}
            </div>
            {transcript.length ? transcript.map((turn) => (
              <div className={`turn ${turn.role}`} key={turn.id}>
                <span>{turn.role === "user" ? "You" : persona?.name.split(" ")[0] ?? "Interviewer"}</span>
                <p>{turn.text}</p>
              </div>
            )) : (
              <div className="empty-transcript">
                <span className="wave">▂▄▆▄▂</span>
                <p>Your conversation will appear here as you speak.</p>
              </div>
            )}
          </div>

          <div className="controls">
            {active ? (
              <button className="end-button" onClick={() => scenario && void end(scenario.id)}>
                <span className="stop-icon" /> End &amp; get feedback
              </button>
            ) : state === "complete" ? (
              <button className="start-button" onClick={reset}>Practice again <span>↗</span></button>
            ) : state === "evaluating" || state === "ending" ? (
              <button className="start-button" disabled>{status[0]}…</button>
            ) : (
              <button
                className="start-button"
                disabled={!scenario || !!loadError}
                onClick={() => scenario && void start(scenario.id, personaId)}
              >
                {state === "error" ? "Try again" : "Start practice"} <span>→</span>
              </button>
            )}
            <p className="control-note">Use headphones for the most natural turn-taking.</p>
          </div>
        </section>
      </section>

      {evaluation ? (
        <section className="feedback" aria-labelledby="feedback-title">
          <div className="section-label"><span>03</span> After the conversation</div>
          <div className="feedback-title-row">
            <div>
              <h2 id="feedback-title">A clearer next attempt.</h2>
              <p>Feedback is grounded in what you said—not how you sound.</p>
            </div>
            <div className="score"><strong>{evaluation.overallScore}</strong><span>/ 5 overall</span></div>
          </div>
          <div className="feedback-grid">
            <article>
              <span className="feedback-icon strength">+</span>
              <h3>What worked</h3>
              <ul>{evaluation.strengths.map((item) => <li key={item}>{item}</li>)}</ul>
            </article>
            <article>
              <span className="feedback-icon improve">↗</span>
              <h3>Sharpen next</h3>
              <ul>{evaluation.improvementAreas.map((item) => <li key={item}>{item}</li>)}</ul>
            </article>
            <article className="retry-focus">
              <span>One focus for your retry</span>
              <p>{evaluation.suggestedRetryFocus}</p>
            </article>
          </div>
          <details className="rubric-details">
            <summary>See evidence by rubric <span>＋</span></summary>
            <div className="rubric-list">
              {evaluation.rubricResults.map((result) => (
                <article key={result.rubricId}>
                  <div><strong>{result.rubricId.replaceAll("-", " ")}</strong><span>{result.score}/5</span></div>
                  <p>{result.evidence}</p>
                  <small>{result.feedback}</small>
                </article>
              ))}
            </div>
          </details>
        </section>
      ) : null}

      <footer>
        <span>Practice the conversations that are difficult to practice alone.</span>
        <span>Private by design · No account needed</span>
      </footer>
    </main>
  );
}
