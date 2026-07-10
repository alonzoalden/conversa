import { BadRequestException, Body, Controller, Inject, Post } from "@nestjs/common";
import { createRealtimeSessionRequestSchema } from "@conversa/contracts";
import { RealtimeService } from "./realtime.service";

@Controller("realtime")
export class RealtimeController {
  constructor(@Inject(RealtimeService) private readonly realtime: RealtimeService) {}

  @Post("session")
  create(@Body() body: unknown) {
    const parsed = createRealtimeSessionRequestSchema.safeParse(body);
    if (!parsed.success) throw new BadRequestException("Invalid session request.");
    return this.realtime.create(parsed.data);
  }
}
