import { NativeEventBus } from "./Shared/infrastructure/MessageNative";
import { SNSMessage } from "./Shared";
import { ExchangeRepository } from "./Exchanges/infrastructure/persistence/ExchangeRepository";
import { InstrumentRepository } from "./Instrument/infrastructure/persistence/InstrumentRepository";
import { AccountRepository } from "./Account/infrastruture/persistence/AccountRepository";
import { AssetRepository } from "./Asset";
import { ClientRepository } from "./Clients/infrastructure/persistence/ClientRepository";
import { CreateExternalTransferExchange } from "./Exchanges/applications/CreateExternalTransferExchange";
import { CounterpartyRepository } from "./Counterparty";
import { WithdrawalRequestMongoRepository } from "./Withdrawals/infrastructure/persistence/WithdrawalRquestRepository";
import { Leyer2IntegrationServiceFiat } from "./Http/services/providers/leyer2/Leyer2IntegrationServiceFiat";
import { Layer2IntegrationAsset } from "./Http/services/providers/leyer2/Layer2IntegrationAsset";
import { TransactionRepository } from "./Transaction/infrastructure/TransactionRepository";
import { ProcessTransactionDepositExchange } from "./Exchanges/applications/ProcessTransactionDepositExchange";
import { QueueTopic } from "./Exchanges/domain/enums/QueueTopic.enum";

NativeEventBus.instance().subscribe(
  QueueTopic.TOPIC_CREATE_NOTYFY_DEPOSIT,
  async (data: any) => {
    await new ProcessTransactionDepositExchange(
      ExchangeRepository.instance(),
      AccountRepository.instance(),
      ClientRepository.instance(),
      SNSMessage.instance(),
      TransactionRepository.instance(),
    ).run(data.deposit);
  },
);
NativeEventBus.instance().subscribe(
  QueueTopic.TOPIC_MAKE_WITHDRAWAL,
  async (data: any) => {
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
    ).run(data.assetCodeDestination);
  },
);
