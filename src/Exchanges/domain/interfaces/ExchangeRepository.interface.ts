import { ExchangeStatus } from "../enums/ExchangeStatus.enum";
import { Exchange } from "../exchange";

export interface IExchangeRepository {
  exchangesExpired(): Promise<Exchange[]>;

  findExchangeById(exchangeId: string): Promise<Exchange>;

  findExchangeByStatus(status: ExchangeStatus): Promise<Exchange[]>;

  upsert(exchange: Exchange): Promise<void>;

  findByExchangeByIds(exchangeId: string[]): Promise<Exchange[]>;

  findByExchangeByAssetcodeInProcessing(
    status: ExchangeStatus,
    assetCodeDestination: string,
  ): Promise<Exchange[]>;

  findByExchangeByAssetcodeInProcessingSource(
    status: ExchangeStatus,
    assetCode: string,
  ): Promise<Exchange[]>;

  updateExchangeByIds(
    exchange: Exchange[],
    status: ExchangeStatus,
  ): Promise<void>;
}
