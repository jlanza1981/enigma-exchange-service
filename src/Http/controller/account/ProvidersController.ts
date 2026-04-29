import { ExceptionResponse, HttpStatus } from "../../../Shared";
import { logger } from "../../../app";
import { ProvidersPayload } from "../../../Account/domain/types/ProvidersPayload.type";
import { createProviders } from "../../../Providers/applications/CreateProviders";
import { ProvidersRepository } from "../../../Providers/infrastructure/persistence/ProvidersRepository";

export class ProvidersController {
  static async create(providers: ProvidersPayload, answer: any) {
    try {
      await new createProviders(ProvidersRepository.instance()).run(
        providers.nameProviders,
        providers.type,
      );

      answer
        .status(HttpStatus.OK)
        .send({ message: "successfully registered Provider" });
    } catch (e) {
      logger.error(`create Provider error ${JSON.stringify(e)}`);
      ExceptionResponse(e, answer);
    }
  }
}
