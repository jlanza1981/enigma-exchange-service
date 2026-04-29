import { ITransactionRepository } from "../../Transaction/domain/interfaces/TransactionRepository.interface";
import { Transaction } from "../../Transaction/domain/Transaction";
import { Account } from "../../Account/domain/Account";
import { TransactionType } from "../../Transaction/domain/enums/TransactionType.enum";
import { WithdrawalStatus } from "../../Shared";
import { Transactions } from "../../Transaction/domain/types/Transaction.type";

export abstract class MakeTransferAbstract {
  constructor(
    protected readonly transactionRepository: ITransactionRepository,
  ) {}

  protected async createWithdrawalTransaction(
    account: Account,
    amount: number,
    type: TransactionType,
    description: string,
    status: WithdrawalStatus,
    transactionId: string,
  ): Promise<Transaction> {
    const payloadTransaction: Transactions = {
      providerAccountId: account.getAccountId(),
      assetCode: account.getAssetCode(),
      amount: amount,
      type: type,
      description: description,
      status: status,
      transactionWithdrawalId: transactionId,
    };
    console.log("payloadTransaction", payloadTransaction);
    const transaction: Transaction =
      Transaction.newTransaction(payloadTransaction);

    await this.transactionRepository.upsert(transaction);

    return transaction;
  }
}
