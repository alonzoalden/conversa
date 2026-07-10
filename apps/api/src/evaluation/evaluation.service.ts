import {
  BadGatewayException,
  Inject,
  Injectable,
  ServiceUnavailableException,
} from "@nestjs/common";
import type { EvaluateSessionRequest } from "@conversa/contracts";
import { sessionEvaluationSchema } from "@conversa/contracts";
import OpenAI from "openai";
import { zodTextFormat } from "openai/helpers/zod";
import { ScenariosService } from "../scenarios/scenarios.service";
import { buildEvaluationPrompt } from "./evaluation.prompt";

@Injectable()
export class EvaluationService {
  constructor(@Inject(ScenariosService) private readonly scenarios: ScenariosService) {}

  async evaluate(input: EvaluateSessionRequest) {
    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
      throw new ServiceUnavailableException(
        "Feedback is not configured. Add the server API key and restart.",
      );
    }
    const scenario = this.scenarios.get(input.scenarioId);
    const openai = new OpenAI({ apiKey });

    try {
      const response = await openai.responses.parse({
        model: process.env.OPENAI_EVALUATION_MODEL ?? "gpt-5.6",
        input: [
          {
            role: "system",
            content:
              "You are the post-session evaluator, separate from the interviewer. Return grounded, actionable feedback only after the completed conversation.",
          },
          { role: "user", content: buildEvaluationPrompt(scenario, input.transcript) },
        ],
        text: { format: zodTextFormat(sessionEvaluationSchema, "session_evaluation") },
      });

      if (!response.output_parsed) {
        throw new Error("Evaluation response was empty or refused.");
      }
      const evaluation = response.output_parsed;
      const expected = new Set(scenario.rubric.map((item) => item.id));
      const returned = new Set(evaluation.rubricResults.map((item) => item.rubricId));
      if ([...expected].some((id) => !returned.has(id))) {
        throw new Error("Evaluation omitted rubric dimensions.");
      }
      return evaluation;
    } catch (error) {
      console.error("Evaluation failed", error instanceof Error ? error.message : error);
      throw new BadGatewayException(
        "Feedback could not be generated. Your transcript is still available; please try again.",
      );
    }
  }
}
