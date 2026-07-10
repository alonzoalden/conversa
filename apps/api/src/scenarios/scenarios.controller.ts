import { Controller, Get, Inject } from "@nestjs/common";
import { ScenariosService } from "./scenarios.service";

@Controller("scenarios")
export class ScenariosController {
  constructor(@Inject(ScenariosService) private readonly scenarios: ScenariosService) {}

  @Get()
  list() {
    return this.scenarios.list();
  }
}
