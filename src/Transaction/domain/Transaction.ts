import { Transactions } from "./types/Transaction.type";
import { TransactionType } from "./enums/TransactionType.enum";
import { WithdrawalStatus } from "../../Shared";
import { AggregateRoot } from "../../Shared/domain/AggregateRoot";
import { IdentifyEntityAdapter } from "../../Shared/adapters/IdentifyEntity.adapter";

export class Transaction extends AggregateRoot {
  private id?: string;
  private transactionId: string;
  private transactionWithdrawalId?: string;
  private assetCode: string;
  private providerAccountId: string;
  private amount: number;
  private type: TransactionType;
  private status: WithdrawalStatus;
  private description: string;
  private createdAt: Date;

  static newTransaction(transaction: Transactions): Transaction {
    const t = new Transaction();
    t.transactionId = IdentifyEntityAdapter.get();
    t.transactionWithdrawalId = transaction.transactionWithdrawalId;
    t.providerAccountId = transaction.providerAccountId;
    t.assetCode = transaction.assetCode;
    t.amount = transaction.amount;
    t.type = transaction.type;
    t.status = transaction.status;
    t.description = transaction.description;
    t.createdAt = new Date();
    return t;
  }

  static fromPrimitives(id: string, data: any): Transaction {
    const t = new Transaction();
    t.id = id;
    t.transactionId = data.transactionId;
    t.transactionWithdrawalId = data.transactionWithdrawalId;
    t.providerAccountId = data.providerAccountId;
    t.assetCode = data.assetCode;
    t.amount = data.amount;
    t.type = data.type;
    t.description = data.description;
    t.status = data.status;
    t.createdAt = new Date();
    return t;
  }

  getId(): string {
    return this.id;
  }

  getTransactionId() {
    return this.transactionId;
  }

  setTransactionWithdrawalId(transactionWithdrawalId: string): Transaction {
    this.transactionWithdrawalId = transactionWithdrawalId;
    return this;
  }

  toPrimitives(): any {
    return {
      transactionId: this.transactionId,
      transactionWithdrawalId: this.transactionWithdrawalId,
      providerAccountId: this.providerAccountId,
      assetCode: this.assetCode,
      amount: this.amount,
      type: this.type,
      createdAt: this.createdAt,
      description: this.description,
      status: this.status,
    };
  }
}
