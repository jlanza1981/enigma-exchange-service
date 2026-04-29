import { CounterpartyAsset } from "../../../Counterparty/domain/CounterpartyAsset";
import { WithdrawalPurpose } from "../enums/WithdrawalPurpose.enum";

export type WithdrawalAssetPayload = {
  accountId: string;
  amount: number;
  counterparty?: CounterpartyAsset;
  instructionForDeposit: string;
  reference: string;
  purpose: WithdrawalPurpose;
  assetCode: string;
};
