import { IExchangeProviderService } from "../domain/interfaces/ExchangeProviderService.interface";
import { RequestExchangePayload } from "../domain/types/RequestExchangePayload.type";
import { logger } from "../../app";
import { CreateExchangeResponse } from "../domain/types/CreateExchangeResponse.type";
import * as process from "process";
import { ExchangeStatus } from "../domain/enums/ExchangeStatus.enum";
import { IExchangeRepository } from "../domain/interfaces/ExchangeRepository.interface";
import { OperationType } from "../domain/enums/OperationType.enum";
import { Exchange } from "../domain/exchange";
import { FindClientById } from "../../Instrument/applications/FindClientById";
import { FindByClientId } from "../../Clients/applications/FindByClientId";
import { IClientRepository } from "../../Clients/domain/interfaces/ClientRepository.interface";
import { Client } from "../../Clients/domain/Client";
import { createExchangeResponseDTO } from "../infrastructure/DTO/createExchangeResponseDTOVoldemort";
import { IInstrumentRepository } from "../../Instrument/domain/interfaces/InstrumentRepository.interface";

export class CreateExchange {
  priva;

  constructor(
    private readonly exchangeIntegratorService: IExchangeProviderService,
    private readonly exchageRepository: IExchangeRepository,
    private readonly instrumentsRepository: IInstrumentRepository,
    private readonly clientRepository: IClientRepository,
  ) {}

  async run(requestExchange: RequestExchangePayload): Promise<any> {
    await new FindClientById(this.instrumentsRepository).run(
      requestExchange.instrument,
      process.env.ENIGMA_PROVIDER_ID,
    );
    const client: Client = await new FindByClientId(this.clientRepository).run(
      requestExchange.clientId,
    );
    const assetCode = requestExchange.instrument.split("-");

    const responseExchangeService: CreateExchangeResponse =
      await this.exchangeIntegratorService.createExchange(requestExchange);

    logger.info(
      "Precio de mercado enigma: " + JSON.stringify(responseExchangeService),
    );

    const payload = {
      clientId: client,
      type: responseExchangeService.side,
      price: responseExchangeService.price,
      sourceDetails: {
        assetCode:
          requestExchange.side == OperationType.BUY
            ? assetCode[1]
            : assetCode[0],
        amountDebit: requestExchange.quantity,
        amountWithCommission: 0,
      },
      destinationDetails: {
        assetCode:
          requestExchange.side == OperationType.BUY
            ? assetCode[0]
            : assetCode[1],
        amountCredit:
          responseExchangeService.side == OperationType.BUY
            ? responseExchangeService.quantity
            : responseExchangeService.quantity * responseExchangeService.price,
        price: responseExchangeService.price,
      },
      status: ExchangeStatus.REQUESTED,
      instrument: responseExchangeService.instrument,
    };
    const exchange: Exchange = Exchange.newExchange(payload);
    await this.exchageRepository.upsert(exchange);

    logger.info(`solcitud enviada con exito`);

    return createExchangeResponseDTO(exchange);
  }
}
