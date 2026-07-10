import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
} from "@nestjs/common";

interface HttpResponse {
  status(code: number): HttpResponse;
  json(body: unknown): void;
}

@Catch()
export class ApiErrorFilter implements ExceptionFilter {
  catch(error: unknown, host: ArgumentsHost) {
    const response = host.switchToHttp().getResponse<HttpResponse>();
    const status =
      error instanceof HttpException
        ? error.getStatus()
        : HttpStatus.INTERNAL_SERVER_ERROR;
    const message =
      error instanceof HttpException
        ? this.messageFor(error.getResponse())
        : "The service could not complete the request.";

    if (!(error instanceof HttpException)) {
      console.error("Unhandled API error", error instanceof Error ? error.message : error);
    }

    response.status(status).json({ error: message });
  }

  private messageFor(value: string | object) {
    if (typeof value === "string") return value;
    if ("message" in value) {
      const message = value.message;
      return Array.isArray(message) ? message.join(", ") : String(message);
    }
    return "The request could not be completed.";
  }
}
