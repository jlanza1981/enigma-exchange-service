import { logger } from "../../app";
import { IClientRepository } from "../domain/interfaces/ClientRepository.interface";
import { FeeSwapPayload } from "../domain/types/FeeSwapPayload.type";

export class UpdateFeeSwapClient {
  constructor(private readonly clientRepository: IClientRepository) {}

  async run(feeSwap: FeeSwapPayload): Promise<void> {
    await this.clientRepository.updateFeeSwap(
      feeSwap.clientId,
      feeSwap.feeSwap,
    );
    logger.info(`feeSwap updated successfully`);
  }
}
