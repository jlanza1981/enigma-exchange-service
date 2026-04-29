import { ExceptionResponse } from "../../../Shared";
import { logger } from "../../../app";
import { RegisterCounterpaty } from "../../../Counterparty/Applications/RegisterCounterpaty";
import { BankingRepository } from "../../../Banking/infrastructure/persistence/BankingRepository";
import { Leyer2IntegrationServiceFiat } from "../../services/providers/leyer2/Leyer2IntegrationServiceFiat";
import { RegisterCounterpartyAsset } from "../../../Counterparty/Applications/RegisterCounterpartyAsset";
import { Layer2IntegrationAsset } from "../../services/providers/leyer2/Layer2IntegrationAsset";
import { SearchCounterpartyPendding } from "../../../Counterparty/Applications/searches/SearchCounterpartyPendding";
import { CounterpartyRepository } from "../../../Counterparty/";
import { HttpStatus } from "../../../Shared/";
import { AccountRepository } from "../../../Account/infrastruture/persistence/AccountRepository";

export class CounterpartyController {
  static async registerCounterpartyFiat(counterparty, res) {
    try {
      const requesExchange = await new RegisterCounterpaty(
        AccountRepository.instance(),
        CounterpartyRepository.instance(),
        BankingRepository.instance(),
        Leyer2IntegrationServiceFiat.instance(),
      ).run(counterparty);
      res
        .status(HttpStatus.OK)
        .send({ message: "CounterpartyFiat successful", data: requesExchange });
    } catch (e) {
      logger.error(`create CounterpartyFiat error ${JSON.stringify(e)}`);
      ExceptionResponse(e, res);
    }
  }

  static async registerCounterpartyAsset(counterparty, res) {
    try {
      const requesExchange = await new RegisterCounterpartyAsset(
        AccountRepository.instance(),
        CounterpartyRepository.instance(),
        Layer2IntegrationAsset.instance(),
      ).run(counterparty);

      res.status(HttpStatus.OK).send({
        message: "CounterpartyAsset successful",
        data: requesExchange,
      });
    } catch (e) {
      logger.error(`create CounterpartyAsset error ${JSON.stringify(e)}`);
      ExceptionResponse(e, res);
    }
  }

  static async searchCounterparty(res) {
    try {
      await new SearchCounterpartyPendding(
        Leyer2IntegrationServiceFiat.instance(),
        CounterpartyRepository.instance(),
      ).run();

      res.status(HttpStatus.OK).send({
        message: "Counterparty successful",
      });
    } catch (e) {
      logger.error(`search Counterparty error ${JSON.stringify(e)}`);
      ExceptionResponse(e, res);
    }
  }
}
