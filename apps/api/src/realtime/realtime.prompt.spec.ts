import { describe, expect, it } from "vitest";
import { scenarios } from "../scenarios/scenario.data";
import { buildRealtimeInstructions } from "./realtime.prompt";

describe("buildRealtimeInstructions", () => {
  it("keeps coaching out of the live interview and includes observable behavior", () => {
    const scenario = scenarios[0];
    const persona = scenario?.personas.find((item) => item.id === "skeptical");
    expect(scenario).toBeDefined();
    expect(persona).toBeDefined();

    const prompt = buildRealtimeInstructions(scenario!, persona!);

    expect(prompt).toContain("Never score, coach");
    expect(prompt).toContain("skepticism: high");
    expect(prompt).toContain("Ask for evidence");
    expect(prompt).toContain(scenario!.openingPrompt);
  });
});
