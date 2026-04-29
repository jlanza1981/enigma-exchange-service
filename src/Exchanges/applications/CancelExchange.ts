import { logger } from "../../app";
import { ExchangeStatus } from "../domain/enums/ExchangeStatus.enum";
import { IExchangeRepository } from "../domain/interfaces/ExchangeRepository.interface";
import { Exchange } from "../domain/exchange";
import { ExchangeNotFoundToCancel } from "../domain/exceptions/ExchangeNotFoundToCancel";

export class CancelExchange {
  constructor(private readonly exchageRepository: IExchangeRepository) {}

  async run(): Promise<any> {
    const exchanges: Exchange[] =
      await this.exchageRepository.exchangesExpired();

    if (exchanges.length == 0) {
      logger.info(`Exchange Not Found To Cancel`);
      throw new ExchangeNotFoundToCancel();
    }

    for (const e of exchanges) {
      e.setStatus(ExchangeStatus.CANCELLED);
      await this.exchageRepository.upsert(e);
    }

    logger.info(`solicitud cancelada con exito`);
  }
}
