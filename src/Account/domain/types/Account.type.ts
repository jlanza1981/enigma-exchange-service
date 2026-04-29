import { TypeAccount } from "../enums/TypeAccount.enum";

export type AccountType = {
  accountId: string;
  providerBankId: string;
  assetCode: string;
  accountType: TypeAccount;
};
