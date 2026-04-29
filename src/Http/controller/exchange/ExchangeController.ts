import { ExceptionResponse } from "../../../Shared";
import { logger } from "../../../app";
import { InstrumentRepository } from "../../../Instrument/infrastructure/persistence/InstrumentRepository";
import { AcceptExchange } from "../../../Exchanges/applications/AcceptExchange";
import { CreateExchange } from "../../../Exchanges/applications/CreateExchange";
import { ExchangeRepository } from "../../../Exchanges/infrastructure/persistence/ExchangeRepository";
import { EnigmaTradingServices } from "../../services/providers/enigma/EnigmaTradingServices";
import { HttpStatus } from "../../../Shared/";
import { SearchExchange } from "../../../Exchanges/applications/searchExchange";
import { ClientRepository } from "../../../Clients/infrastructure/persistence/ClientRepository";

export class ExchangeController {
  static async create(exchange, res) {
    try {
      const requesExchange = await new CreateExchange(
        EnigmaTradingServices.instance(),
        ExchangeRepository.instance(),
        InstrumentRepository.instance(),
        ClientRepository.instance(),
      ).run(exchange);

      res
        .status(HttpStatus.OK)
        .send({ message: "exchange request successful", data: requesExchange });
    } catch (e) {
      logger.error(`create Exchange error ${JSON.stringify(e)}`);
      ExceptionResponse(e, res);
    }
  }

  static async accept(exchangeId, res) {
    try {
      const requesExchange = await new AcceptExchange(
        EnigmaTradingServices.instance(),
        ExchangeRepository.instance(),
      ).run(exchangeId);

      res
        .status(HttpStatus.OK)
        .send({ message: "exchange request successful", data: requesExchange });
    } catch (e) {
      logger.error(`accept Exchange error ${JSON.stringify(e)}`);
      ExceptionResponse(e, res);
    }
  }

  static async search(exchangeId, res) {
    try {
      const requesExchange = await new SearchExchange(
        ExchangeRepository.instance(),
      ).run(exchangeId);

      res
        .status(HttpStatus.OK)
        .send({ message: "exchange find successful", data: requesExchange });
    } catch (e) {
      logger.error(`search Exchange error ${JSON.stringify(e)}`);
      ExceptionResponse(e, res);
    }
  }
}
