import { describe, expect, it } from "vitest";
import { sessionEvaluationSchema } from "@conversa/contracts";

describe("sessionEvaluationSchema", () => {
  it("requires linked evidence, pivotal moments, and one retry plan", () => {
    const result = sessionEvaluationSchema.safeParse({
      overallSummary: "The decision was clear, but the outcome needed stronger evidence.",
      overallScore: 3,
      rubricResults: [{
        rubricId: "evidence-outcomes",
        score: 3,
        evidence: [{ transcriptTurnId: "turn-1", excerpt: "We saw improvement", explanation: "The outcome was not quantified." }],
        feedback: "Name the measurement and baseline.",
      }],
      strengths: ["Stated the decision directly."],
      improvementAreas: ["Quantify the outcome."],
      missedOpportunities: ["Could have named the baseline."],
      pivotalMoments: [{ transcriptTurnId: "turn-1", title: "Outcome claim", explanation: "This was the key unsupported claim." }],
      retryPlan: { primaryFocus: "Evidence", instruction: "State one baseline and result.", successSignal: "The outcome includes a before-and-after measure." },
    });

    expect(result.success).toBe(true);
  });
});
