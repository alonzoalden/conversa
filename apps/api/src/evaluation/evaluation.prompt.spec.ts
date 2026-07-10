import { describe, expect, it } from "vitest";
import { scenarios } from "../scenarios/scenario.data";
import { buildEvaluationPrompt } from "./evaluation.prompt";

describe("buildEvaluationPrompt", () => {
  it("requires evidence and preserves the fairness boundary", () => {
    const prompt = buildEvaluationPrompt(scenarios[0]!, [
      {
        id: "turn-1",
        role: "user",
        text: "I chose server rendering after testing interaction latency.",
        createdAt: new Date().toISOString(),
      },
    ]);

    expect(prompt).toContain("Use only transcript evidence");
    expect(prompt).toContain("Do not reward verbosity");
    expect(prompt).toContain("evidence-outcomes");
    expect(prompt).toContain("[turn-1] CANDIDATE: I chose server rendering");
  });
});
