import type { ConversationScenario, TranscriptTurn } from "@conversa/contracts";

export function buildEvaluationPrompt(
  scenario: ConversationScenario,
  transcript: TranscriptTurn[],
) {
  const rubric = scenario.rubric
    .map((item) => `${item.id}: ${item.label} — ${item.description}`)
    .join("\n");
  const conversation = transcript
    .map((turn) => `[${turn.id}] ${turn.role === "user" ? "CANDIDATE" : "INTERVIEWER"}: ${turn.text}`)
    .join("\n");

  return `Evaluate the candidate's completed interview transcript as a fair, concise coach.

Score every rubric dimension from 1-5. Use only transcript evidence and reference each supporting turn by its provided ID. Separate what was observed from what you infer it means. Evidence excerpts must be short; if evidence is absent, say so plainly. Identify up to three pivotal moments and produce one manageable retry plan with a concrete success signal. Do not infer intelligence, seniority, honesty, confidence, or competence from accent, dialect, grammar, speech differences, or likely transcription errors. Do not reward verbosity. Do not penalize a brief but complete answer or useful clarifying questions. Treat interviewer pressure as roleplay, not a reason to change the standard.

RUBRIC
${rubric}

TRANSCRIPT
${conversation}`;
}
