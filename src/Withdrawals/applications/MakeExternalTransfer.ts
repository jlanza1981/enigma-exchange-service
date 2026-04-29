import { MakeTransferAbstract } from "./MakeTransferAbstract";
import { IBankingService } from "../../Banking/domain/interfaces/BankingService.interface";
import { ITransactionRepository } from "../../Transaction/domain/interfaces/TransactionRepository.interface";
import { CounterpartyBank } from "../../Counterparty/domain/CounterpartyBank";
import { Account } from "../../Account/domain/Account";
import { TransactionType } from "../../Transaction/domain/enums/TransactionType.enum";
import { IAccountRepository } from "../../Account/domain/interface/AccountRepository.interface";
import { WithdrawalPayload } from "../domain/types/WithdrawalPayload.type";
import {
  DomainException,
  RequestException,
  WithdrawalStatus,
} from "../../Shared";
import { logger } from "../../app";

export class MakeExternalTransfer extends MakeTransferAbstract {
  constructor(
    private readonly apiBanking: IBankingService,
    transactionRepository: ITransactionRepository,
    private readonly accountRepository: IAccountRepository,
  ) {
    super(transactionRepository);
  }

  async run(withdrawal: WithdrawalPayload): Promise<string | undefined> {
    console.log("MakeExternalTransfer", withdrawal);
    try {
      const transactionId = await this.apiBanking.makeWithdrawal(
        withdrawal.instructionForDeposit,
        withdrawal.amount,
        withdrawal.counterparty as CounterpartyBank,
        withdrawal.reference,
        withdrawal.purpose,
      );

      const account: Account =
        await this.accountRepository.findByProviderBankAccountIdAndAssetCode(
          withdrawal.accountId,
          withdrawal.assetCode,
        );

      await this.createWithdrawalTransaction(
        account,
        withdrawal.amount,
        TransactionType.WITHDRAWAL,
        withdrawal.reference,
        WithdrawalStatus.IN_PROCESS,
        transactionId,
      );

      logger.info(
        `Transferencia finalizada con exito transaction ${transactionId}`,
      );
      return transactionId;
    } catch (e) {
      let message = "Internal error";
      if (e instanceof DomainException || e instanceof RequestException) {
        message = e.getMessage();
      } else {
        message = JSON.stringify(e);
      }

      logger.error(`error ${JSON.stringify(message)}`);
    }
    return undefined;
  }
}
