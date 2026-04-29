import { ExceptionResponse, HttpStatus } from "../../../Shared";
import { CreateClient } from "../../../Clients/applications/CreateClient";
import { ClientsType } from "../../../Clients/domain/types/Clients.type";
import { logger } from "../../../app";
import { ClientRepository } from "../../../Clients/infrastructure/persistence/ClientRepository";
import { FeeSwapPayload } from "../../../Clients/domain/types/FeeSwapPayload.type";
import { UpdateFeeSwapClient } from "../../../Clients/applications/UpdateFeeSwapClient";
import { GenerateCredentials } from "../../../Shared/helpers/GenerateCredentials";

export class ClientController {
  static async create(client: ClientsType, answer: any) {
    try {
      await new CreateClient(ClientRepository.instance()).run(client);

      answer
        .status(HttpStatus.OK)
        .send({ message: "successfully registered customer" });
    } catch (e) {
      logger.error(`create Client error ${JSON.stringify(e)}`);
      ExceptionResponse(e, answer);
    }
  }

  static async createCredentials(answer: any) {
    try {
      const credentials = await GenerateCredentials();

      answer.status(HttpStatus.OK).send({
        message: "credentials created successfully",
        credentials: credentials,
      });
    } catch (e) {
      logger.error(`credentials created error ${JSON.stringify(e)}`);
      ExceptionResponse(e, answer);
    }
  }

  static async updateFeeSwap(FeeSwap: FeeSwapPayload, answer: any) {
    try {
      await new UpdateFeeSwapClient(ClientRepository.instance()).run(FeeSwap);

      answer
        .status(HttpStatus.OK)
        .send({ message: "feeSwap updated successfully" });
    } catch (e) {
      logger.error(`error update feeSwap ${JSON.stringify(e)}`);
      ExceptionResponse(e, answer);
    }
  }
}
