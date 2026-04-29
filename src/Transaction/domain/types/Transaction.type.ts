import { TransactionType } from "../enums/TransactionType.enum";
import { WithdrawalStatus } from "../../../Shared";

export type Transactions = {
  providerAccountId: string;
  amount: number;
  type: TransactionType;
  description?: string;
  assetCode: string;
  status: WithdrawalStatus;
  transactionWithdrawalId?: string;
};
