import { IExchangeRepository } from "../domain/interfaces/ExchangeRepository.interface";
import { Exchange } from "../domain/exchange";

export class SearchExchange {
  constructor(private readonly exchageRepository: IExchangeRepository) {}

  async run(exchangeId: string): Promise<any> {
    const exchange: Exchange =
      await this.exchageRepository.findExchangeById(exchangeId);
    return exchange;
  }
}
