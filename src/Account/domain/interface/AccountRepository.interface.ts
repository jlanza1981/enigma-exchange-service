import { Account } from "../Account";

export interface IAccountRepository {
  findAByAccountId(accountId: string): Promise<Account | undefined>;

  findByProviderBankId(
    providerAccountId: string,
  ): Promise<Account[] | undefined>;

  findByProviderBankAccountIdAndAssetCode(
    AccountId: string,
    assetCode: string,
  ): Promise<Account | undefined>;

  upsert(account: Account): Promise<void>;
}
