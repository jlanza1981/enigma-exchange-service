import { ExchangeRepository } from "../../src/Exchanges/infrastructure/persistence/ExchangeRepository";
import { InstrumentRepository } from "../../src/Instrument/infrastructure/persistence/InstrumentRepository";
import { CreateExternalTransferExchange } from "../../src/Exchanges/applications/CreateExternalTransferExchange";
import { AccountRepository } from "../../src/Account/infrastruture/persistence/AccountRepository";
import { WithdrawalRequestMongoRepository } from "../../src/Withdrawals/infrastructure/persistence/WithdrawalRquestRepository";
import { Leyer2IntegrationServiceFiat } from "../../src/Http/services/providers/leyer2/Leyer2IntegrationServiceFiat";
import { Layer2IntegrationAsset } from "../../src/Http/services/providers/leyer2/Layer2IntegrationAsset";
import { TransactionRepository } from "../../src/Transaction/infrastructure/TransactionRepository";
import { CounterpartyRepository } from "../../src/Counterparty";
import { AssetRepository } from "../../src/Asset";

describe("Create Withdrawals", () => {
  it("External Transfer", async () => {
    const assetCodeSource = "USD";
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
      ).run(assetCodeSource);
      // console.log("response", response);
    } catch (e) {
      console.log(e);
    }
  });
});
