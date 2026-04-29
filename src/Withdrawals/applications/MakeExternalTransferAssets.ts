import { MakeTransferAbstract } from "./MakeTransferAbstract";
import { IBlockchainService } from "../../Blockchain/interfaces/BlockchainService.interface";
import { ITransactionRepository } from "../../Transaction/domain/interfaces/TransactionRepository.interface";
import { TransactionType } from "../../Transaction/domain/enums/TransactionType.enum";
import { Account } from "../../Account/domain/Account";
import { IAccountRepository } from "../../Account/domain/interface/AccountRepository.interface";
import {
  DomainException,
  RequestException,
  WithdrawalStatus,
} from "../../Shared";
import { WithdrawalAssetPayload } from "../domain/types/WithdrawalAssetPayload.type";
import { CounterpartyAsset } from "../../Counterparty/domain/CounterpartyAsset";
import { logger } from "../../app";
import { IExchangeRepository } from "../../Exchanges/domain/interfaces/ExchangeRepository.interface";
import { ExchangeStatus } from "../../Exchanges/domain/enums/ExchangeStatus.enum";
import { Exchange } from "../../Exchanges/domain/exchange";

export class MakeExternalTransferAssets extends MakeTransferAbstract {
  constructor(
    private readonly blockchainService: IBlockchainService,
    transactionRepository: ITransactionRepository,
    private readonly accountRepository: IAccountRepository,
    private readonly exchangeRepository: IExchangeRepository,
  ) {
    super(transactionRepository);
  }

  async run(
    withdrawalAsset: WithdrawalAssetPayload,
    exchange: Exchange,
  ): Promise<string | null> {
    const account: Account =
      await this.accountRepository.findByProviderBankAccountIdAndAssetCode(
        withdrawalAsset.accountId,
        withdrawalAsset.assetCode,
      );

    try {
      const transactionId: string = await this.blockchainService.makeWithdrawal(
        withdrawalAsset.instructionForDeposit,
        withdrawalAsset.amount,
        withdrawalAsset.counterparty as CounterpartyAsset,
        withdrawalAsset.reference,
        withdrawalAsset.purpose,
      );
      /*UPDATE EXCHANGE*/
      exchange.setStatus(ExchangeStatus.PAYMENT_IN_PROCESS);
      this.exchangeRepository.upsert(exchange);

      logger.info(`makeWithdrawal ${JSON.stringify(transactionId)}`);
      await this.createWithdrawalTransaction(
        account,
        withdrawalAsset.amount,
        TransactionType.WITHDRAWAL,
        withdrawalAsset.reference,
        WithdrawalStatus.IN_PROCESS,
        transactionId,
      );
      return transactionId;
    } catch (e) {
      let message = "Internal error";
      if (e instanceof DomainException || e instanceof RequestException) {
        message = e.getMessage();
      } else {
        message = JSON.stringify(e);
      }

      logger.info(`error ${JSON.stringify(message)}`);

      return null;
    }
  }
}
