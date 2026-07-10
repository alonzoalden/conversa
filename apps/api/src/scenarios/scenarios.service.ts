import { Injectable, NotFoundException } from "@nestjs/common";
import { scenarios } from "./scenario.data";

@Injectable()
export class ScenariosService {
  list() {
    return scenarios;
  }

  get(scenarioId: string) {
    const scenario = scenarios.find((item) => item.id === scenarioId);
    if (!scenario) throw new NotFoundException("Unknown scenario.");
    return scenario;
  }

  getPersona(scenarioId: string, personaId: string) {
    const scenario = this.get(scenarioId);
    const persona = scenario.personas.find((item) => item.id === personaId);
    if (!persona) throw new NotFoundException("Unknown interviewer style.");
    return { scenario, persona };
  }
}
