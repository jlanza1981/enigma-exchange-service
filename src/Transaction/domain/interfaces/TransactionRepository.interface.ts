import { Transaction } from "../Transaction";
import { TransactionType } from "../enums/TransactionType.enum";

export interface ITransactionRepository {
  findTransactiontById(transactionId: string): Promise<Transaction | undefined>;

  findTransactiontByProviderId(providerId: string): Promise<Transaction[]>;

  findTransactionByType(transaction: TransactionType): Promise<Transaction[]>;

  upsert(transaction: Transaction): Promise<void>;
}
