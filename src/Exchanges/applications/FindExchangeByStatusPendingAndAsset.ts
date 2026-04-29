import { IExchangeRepository } from "../domain/interfaces/ExchangeRepository.interface";
import { Exchange } from "../domain/exchange";
import { ExchangeStatus } from "../domain/enums/ExchangeStatus.enum";
import { logger } from "../../app";

export class FindExchangeByStatusPendingAndAsset {
  constructor(private readonly exchangeRepository: IExchangeRepository) {}

  async run(status: ExchangeStatus, assetCode: string) {
    const exchanges: Exchange[] =
      await this.exchangeRepository.findByExchangeByAssetcodeInProcessing(
        status,
        assetCode,
      );

    if (exchanges.length == 0) {
      logger.info("No existen exchanges PENDING");
      return;
    }
    return exchanges;
  }
}
