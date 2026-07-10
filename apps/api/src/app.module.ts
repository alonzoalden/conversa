import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { HealthController } from "./health.controller";
import { ScenariosController } from "./scenarios/scenarios.controller";
import { ScenariosService } from "./scenarios/scenarios.service";
import { RealtimeController } from "./realtime/realtime.controller";
import { RealtimeService } from "./realtime/realtime.service";
import { EvaluationController } from "./evaluation/evaluation.controller";
import { EvaluationService } from "./evaluation/evaluation.service";

@Module({
  imports: [ConfigModule.forRoot({ isGlobal: true })],
  controllers: [
    HealthController,
    ScenariosController,
    RealtimeController,
    EvaluationController,
  ],
  providers: [ScenariosService, RealtimeService, EvaluationService],
})
export class AppModule {}
