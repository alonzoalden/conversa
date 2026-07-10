import { BadRequestException, Body, Controller, Inject, Post } from "@nestjs/common";
import { evaluateSessionRequestSchema } from "@conversa/contracts";
import { EvaluationService } from "./evaluation.service";

@Controller("sessions")
export class EvaluationController {
  constructor(@Inject(EvaluationService) private readonly evaluation: EvaluationService) {}

  @Post("evaluate")
  evaluate(@Body() body: unknown) {
    const parsed = evaluateSessionRequestSchema.safeParse(body);
    if (!parsed.success) throw new BadRequestException("Invalid evaluation request.");
    return this.evaluation.evaluate(parsed.data);
  }
}
