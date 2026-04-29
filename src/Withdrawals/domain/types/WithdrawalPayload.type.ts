import { CounterpartyBank } from "../../../Counterparty/domain/CounterpartyBank";
import { WithdrawalPurpose } from "../enums/WithdrawalPurpose.enum";

export type WithdrawalPayload = {
  accountId: string;
  amount: number;
  counterparty: CounterpartyBank;
  instructionForDeposit: string;
  reference: string;
  purpose: WithdrawalPurpose;
  assetCode: string;
};
