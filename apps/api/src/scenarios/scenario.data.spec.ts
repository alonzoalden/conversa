import { describe, expect, it } from "vitest";
import { scenarios } from "./scenario.data";

describe("scenario configuration", () => {
  it("keeps the first MVP focused and behavior-driven", () => {
    expect(scenarios).toHaveLength(1);
    const scenario = scenarios[0]!;
    expect(scenario.version).toBe(1);
    expect(scenario.personas).toHaveLength(3);
    expect(scenario.rubric).toHaveLength(8);
    expect(scenario.personas.every((persona) => persona.behaviorTriggers.length > 0)).toBe(true);
    expect(scenario.personas.every((persona) => persona.concerns.length > 0)).toBe(true);
  });

  it("uses stable unique identifiers", () => {
    const scenario = scenarios[0]!;
    expect(new Set(scenario.personas.map((persona) => persona.id)).size).toBe(3);
    expect(new Set(scenario.rubric.map((item) => item.id)).size).toBe(8);
  });
});
