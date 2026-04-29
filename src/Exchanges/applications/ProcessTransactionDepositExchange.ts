import { IExchangeRepository } from "../domain/interfaces/ExchangeRepository.interface";
import { IAccountRepository } from "../../Account/domain/interface/AccountRepository.interface";
import { IClientRepository } from "../../Clients/domain/interfaces/ClientRepository.interface";
import { ProcessTransactionsDespositPayload } from "../domain/types/ProcessTransactionsDespositPayload.type";
import { logger } from "../../app";
import { Account } from "../../Account/domain/Account";
import { TransactionType } from "../../Transaction/domain/enums/TransactionType.enum";
import { MessageBus } from "../../Shared/domain/interfaces/MessageBus";
import { WithdrawalStatus } from "../../Shared";
import { ExchangeStatus } from "../domain/enums/ExchangeStatus.enum";
import { Client } from "../../Clients/domain/Client";
import { Exchange } from "../domain/exchange";
import { FindByClientId } from "../../Clients/applications/FindByClientId";
import { FindByAccountId } from "../../Account/applications/FindByAccountId";
import { FindExchangeByStatusPendingAndAsset } from "./FindExchangeByStatusPendingAndAsset";
import { Transaction } from "../../Transaction/domain/Transaction";
import { ITransactionRepository } from "../../Transaction/domain/interfaces/TransactionRepository.interface";
import { QueueTopic } from "../domain/enums/QueueTopic.enum";

export class ProcessTransactionDepositExchange {
  constructor(
    private readonly exchangeRepository: IExchangeRepository,
    private readonly accountRepository: IAccountRepository,
    private readonly clientRepository: IClientRepository,
    private readonly eventsMessage: MessageBus,
    private readonly trasactionRepository: ITransactionRepository,
  ) {}

  async run(data: ProcessTransactionsDespositPayload): Promise<any> {
    const client = await new FindByClientId(this.clientRepository).run(
      data.ClientId,
    );
    const account = await new FindByAccountId(this.accountRepository).run(
      data.accountId,
    );
    const exchanges = await new FindExchangeByStatusPendingAndAsset(
      this.exchangeRepository,
    ).run(ExchangeStatus.PENDING, account.getAssetCode());

    let amountDebit = data.amount;
    const exchangeToExecute = exchanges.filter((e) => {
      if (!(amountDebit <= e.getdestinationDetailsExchange().amountCredit)) {
        amountDebit -= e.getdestinationDetailsExchange().amountCredit;
        return e;
      }
    });
    logger.info(`Exchanges to processe ` + JSON.stringify(exchangeToExecute));
    await this.proccessDepositTransaction(
      account,
      data.amount,
      TransactionType.PROVIDER_DEPOSIT,
      "deposit receive de la cuenta: " + account.getAccountId(),
    );

    await this.processPaymentsExchanges(exchangeToExecute, client, account);

    logger.info(`Exchanges successfully processed`);
  }

  private async processPaymentsExchanges(
    exchanges: Exchange[],
    client: Client,
    account: Account,
  ) {
    for (let exchange of exchanges) {
      exchange.markAsNotifyPaymentInProcessing();
      await this.exchangeRepository.upsert(exchange);

      await this.proccessDepositTransaction(
        account,
        exchange.getdestinationDetailsExchange().amountCredit,
        TransactionType.DEPOSIT,
        "deposit receive de la cuenta: " + account.getAccountId(),
      );

      await this.eventsMessage.transmissionMessage(
        JSON.stringify({
          urlServerWebHook: client.getServerWebHook(),
          amount: exchange.getdestinationDetailsExchange().amountCredit,
          exchangeId: exchange.getExchangeId(),
          tenantName: "noba",
        }),
        QueueTopic.TOPIC_NOTIFICATION_DEPOSIT,
      );
    }
    logger.info("deposit processed successfully and sent to webhook");
  }

  private async proccessDepositTransaction(
    account: Account,
    amount: number,
    type: TransactionType,
    description: string,
  ) {
    const payloadTransaction = {
      providerAccountId: account.getAccountId(),
      assetCode: account.getAssetCode(),
      amount: amount,
      type: type,
      description: description,
      status: WithdrawalStatus.PROCESSED,
    };
    const newTransaction = Transaction.newTransaction(payloadTransaction);
    await this.trasactionRepository.upsert(newTransaction);
  }
}
