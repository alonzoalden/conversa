import type {
  ConversationScenario,
  RealtimeSessionCredential,
  SessionEvaluation,
  TranscriptTurn,
} from "@conversa/contracts";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000/api";

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${API_URL}${path}`, {
    ...init,
    headers: { "Content-Type": "application/json", ...init?.headers },
  });
  const body = (await response.json().catch(() => ({}))) as { error?: string };
  if (!response.ok) throw new Error(body.error ?? "The service is temporarily unavailable.");
  return body as T;
}

export function getScenarios() {
  return request<ConversationScenario[]>("/scenarios", { cache: "no-store" });
}

export function createRealtimeSession(scenarioId: string, personaId: string) {
  return request<RealtimeSessionCredential>("/realtime/session", {
    method: "POST",
    body: JSON.stringify({ scenarioId, personaId }),
  });
}

export function evaluateSession(scenarioId: string, transcript: TranscriptTurn[]) {
  return request<SessionEvaluation>("/sessions/evaluate", {
    method: "POST",
    body: JSON.stringify({ scenarioId, transcript }),
  });
}
