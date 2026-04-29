import { ExceptionResponse } from "../../../Shared";
import { logger } from "../../../app";
import { AccountRepository } from "../../../Account/infrastruture/persistence/AccountRepository";
import { CreateExternalTransferExchange } from "../../../Exchanges/applications/CreateExternalTransferExchange";
import { AssetRepository } from "../../../Asset";
import { ExchangeRepository } from "../../../Exchanges/infrastructure/persistence/ExchangeRepository";
import { InstrumentRepository } from "../../../Instrument/infrastructure/persistence/InstrumentRepository";
import { WithdrawalRequestMongoRepository } from "../../../Withdrawals/infrastructure/persistence/WithdrawalRquestRepository";
import { Leyer2IntegrationServiceFiat } from "../../services/providers/leyer2/Leyer2IntegrationServiceFiat";
import { Layer2IntegrationAsset } from "../../services/providers/leyer2/Layer2IntegrationAsset";
import { TransactionRepository } from "../../../Transaction/infrastructure/TransactionRepository";
import { CounterpartyRepository } from "../../../Counterparty/";
import { HttpStatus } from "../../../Shared/";

export class WithdrawalsController {
  static async create(withdrawal, answer: any) {
    try {
      await new CreateExternalTransferExchange(
        ExchangeRepository.instance(),
        InstrumentRepository.instance(),
        CounterpartyRepository.instance(),
        AccountRepository.instance(),
        WithdrawalRequestMongoRepository.instance(),
        Leyer2IntegrationServiceFiat.instance(),
        Layer2IntegrationAsset.instance(),
        TransactionRepository.instance(),
        AssetRepository.instance(),
      ).run(withdrawal);

      answer
        .status(HttpStatus.OK)
        .send({ message: "successfully created withdrawal" });
    } catch (e) {
      logger.error(`create withdrawal error ${JSON.stringify(e)}`);
      ExceptionResponse(e, answer);
    }
  }
}
