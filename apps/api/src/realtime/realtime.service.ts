import {
  BadGatewayException,
  Inject,
  Injectable,
  ServiceUnavailableException,
} from "@nestjs/common";
import type { CreateRealtimeSessionRequest } from "@conversa/contracts";
import { ScenariosService } from "../scenarios/scenarios.service";
import { buildRealtimeInstructions } from "./realtime.prompt";

interface ClientSecretResponse {
  value?: string;
  expires_at?: number;
}

@Injectable()
export class RealtimeService {
  constructor(@Inject(ScenariosService) private readonly scenarios: ScenariosService) {}

  async create(input: CreateRealtimeSessionRequest) {
    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
      throw new ServiceUnavailableException(
        "Voice practice is not configured. Add the server API key and restart.",
      );
    }

    const { scenario, persona } = this.scenarios.getPersona(
      input.scenarioId,
      input.personaId,
    );
    const model = process.env.OPENAI_REALTIME_MODEL ?? "gpt-realtime-2.1";
    const transcriptionModel =
      process.env.OPENAI_TRANSCRIPTION_MODEL ?? "gpt-4o-mini-transcribe";
    const voice = process.env.OPENAI_REALTIME_VOICE ?? "marin";
    const response = await fetch("https://api.openai.com/v1/realtime/client_secrets", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        session: {
          type: "realtime",
          model,
          output_modalities: ["audio"],
          instructions: buildRealtimeInstructions(scenario, persona),
          max_output_tokens: 700,
          audio: {
            input: {
              transcription: { model: transcriptionModel },
              turn_detection: {
                type: "semantic_vad",
                eagerness: persona.patience === "low" ? "high" : "auto",
                create_response: true,
                interrupt_response: true,
              },
            },
            output: { voice },
          },
        },
      }),
    });

    if (!response.ok) {
      const requestId = response.headers.get("x-request-id");
      console.error("Realtime client secret failed", response.status, requestId);
      throw new BadGatewayException(
        "The voice service could not start a session. Please try again.",
      );
    }

    const credential = (await response.json()) as ClientSecretResponse;
    if (!credential.value) {
      throw new BadGatewayException("The voice service returned an invalid session.");
    }

    return { value: credential.value, expiresAt: credential.expires_at, model };
  }
}
