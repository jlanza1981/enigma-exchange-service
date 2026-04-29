import { IExchangeRepository } from "../domain/interfaces/ExchangeRepository.interface";
import { ExchangeStatus } from "../domain/enums/ExchangeStatus.enum";
import { Exchange } from "../domain/exchange";

export class UpdateExchangesByStatus {
  constructor(private readonly exchangeRepository: IExchangeRepository) {}

  async run(
    statusPending: ExchangeStatus,
    statusInProssing: ExchangeStatus,
  ): Promise<any> {
    const exchanges: Exchange[] =
      await this.exchangeRepository.findExchangeByStatus(statusPending);
    await this.exchangeRepository.updateExchangeByIds(
      exchanges,
      statusInProssing,
    );

    return exchanges;
  }
}
