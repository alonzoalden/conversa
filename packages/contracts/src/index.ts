import { z } from "zod";

export const levels = ["low", "medium", "high"] as const;
export const transcriptTurnSchema = z.object({
  id: z.string().min(1).max(200),
  role: z.enum(["user", "assistant"]),
  text: z.string().trim().min(1).max(8_000),
  createdAt: z.string().datetime(),
});

export type TranscriptTurn = z.infer<typeof transcriptTurnSchema>;

export interface ConversationPersona {
  id: string;
  name: string;
  professionalRole: string;
  relationshipToUser: string;
  domainKnowledge: "limited" | "working" | "expert";
  authority: "peer" | "influencer" | "decision-maker";
  canRedirectConversation: boolean;
  warmth: "low" | "medium" | "high";
  patience: "low" | "medium" | "high";
  skepticism: "low" | "medium" | "high";
  formality: "low" | "medium" | "high";
  interruptionFrequency: "never" | "occasional" | "frequent";
  responseLength: "brief" | "moderate";
  followUpIntensity: "light" | "moderate" | "persistent";
  ambiguityLevel: "clear" | "somewhat-vague" | "very-vague";
  silenceTolerance: "low" | "medium" | "high";
  goals: string[];
  concerns: string[];
  knownFacts: string[];
  unknownFacts: string[];
  behaviorInstructions: string[];
  behaviorTriggers: {
    condition:
      | "answer-too-long"
      | "unsupported-claim"
      | "question-not-answered"
      | "contradiction"
      | "missing-tradeoff"
      | "uncertainty-hidden"
      | "strong-answer"
      | "clarifying-question";
    responseStrategy: string;
  }[];
}

export interface RubricItem {
  id: string;
  label: string;
  description: string;
}

export interface ConversationScenario {
  id: string;
  version: number;
  title: string;
  description: string;
  category:
    | "technical-interview"
    | "behavioral-interview"
    | "system-design"
    | "workplace-conversation";
  userRole: string;
  aiRole: string;
  meetingType: string;
  openingPrompt: string;
  context: string[];
  personas: ConversationPersona[];
  conversationGoals: string[];
  briefing: {
    userObjective: string;
    approximateDurationMinutes: number;
  };
  completionConditions: string[];
  rubric: RubricItem[];
}

export const createRealtimeSessionRequestSchema = z.object({
  scenarioId: z.string().min(1).max(100),
  personaId: z.string().min(1).max(100),
});

export const evaluateSessionRequestSchema = z.object({
  scenarioId: z.string().min(1).max(100),
  transcript: z.array(transcriptTurnSchema).min(1).max(120),
});

export const sessionEvaluationSchema = z.object({
  overallSummary: z.string(),
  overallScore: z.number().int().min(1).max(5),
  rubricResults: z.array(
    z.object({
      rubricId: z.string(),
      score: z.number().int().min(1).max(5),
      evidence: z.array(
        z.object({
          transcriptTurnId: z.string(),
          excerpt: z.string(),
          explanation: z.string(),
        }),
      ),
      feedback: z.string(),
    }),
  ),
  strengths: z.array(z.string()).max(5),
  improvementAreas: z.array(z.string()).max(5),
  missedOpportunities: z.array(z.string()).max(5),
  pivotalMoments: z.array(
    z.object({
      transcriptTurnId: z.string(),
      title: z.string(),
      explanation: z.string(),
      suggestedAlternative: z.string().optional(),
    }),
  ).max(4),
  retryPlan: z.object({
    primaryFocus: z.string(),
    instruction: z.string(),
    successSignal: z.string(),
  }),
});

export type CreateRealtimeSessionRequest = z.infer<
  typeof createRealtimeSessionRequestSchema
>;
export type EvaluateSessionRequest = z.infer<typeof evaluateSessionRequestSchema>;
export type SessionEvaluation = z.infer<typeof sessionEvaluationSchema>;

export interface RealtimeSessionCredential {
  value: string;
  expiresAt?: number;
  model: string;
}

export type ConversationState =
  | "idle"
  | "requesting-permissions"
  | "device-check"
  | "creating-session"
  | "connecting"
  | "ready"
  | "user-speaking"
  | "ai-speaking"
  | "recovering"
  | "ending"
  | "evaluating"
  | "complete"
  | "error";
