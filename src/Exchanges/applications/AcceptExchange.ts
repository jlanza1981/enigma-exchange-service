import { IExchangeProviderService } from "../domain/interfaces/ExchangeProviderService.interface";
import { AcceptExchangeResponse } from "../domain/types/AcceptExchangeResponse.type";
import { logger } from "../../app";
import { IExchangeRepository } from "../domain/interfaces/ExchangeRepository.interface";
import { ExchangeStatus } from "../domain/enums/ExchangeStatus.enum";
import { OperationType } from "../domain/enums/OperationType.enum";
import { Exchange } from "../domain/exchange";
import { ExpiredExchange } from "../domain/exceptions/ExpiredExchange";

export class AcceptExchange {
  constructor(
    private readonly exchangeIntegratorService: IExchangeProviderService,
    private readonly exchageRepository: IExchangeRepository,
  ) {}

  async run(exchangeId: string): Promise<any> {
    const exchange: Exchange =
      await this.exchageRepository.findExchangeById(exchangeId);

    if (!exchange) {
      throw new ExpiredExchange();
    }

    const payload = {
      instrument: exchange.getInstrument(),
      side: exchange.getType(),
      quantity: exchange.getSourceDetailsExchange().amountDebit,
    };
    const responseExchangeService: AcceptExchangeResponse =
      await this.exchangeIntegratorService.acceptExchange(payload);

    logger.info(`result service ` + JSON.stringify(responseExchangeService));

    exchange.setStatus(ExchangeStatus.PENDING);
    exchange.setNumOrder(responseExchangeService.id);

    exchange.setDestinationDetails(
      responseExchangeService.quantity,
      responseExchangeService.executed_price,
    );

    const amountWithCommission =
      responseExchangeService.order_type != OperationType.BUY
        ? Number(responseExchangeService.quantity)
        : Number(responseExchangeService.nominal);

    exchange.setSourceDetailsAmountWithCommission(amountWithCommission);
    await this.exchageRepository.upsert(exchange);

    logger.info(`Accept exchange actualizado con exito`);
    return exchange;
  }
}
