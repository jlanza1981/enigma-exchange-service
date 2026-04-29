import { IAccountRepository } from "../domain/interface/AccountRepository.interface";
import { Account } from "../domain/Account";
import { logger } from "../../app";
import { AccountFound } from "../domain/exceptions/AccountFound";
import { AccountType } from "../domain/types/Account.type";

export class CreateAccount {
  constructor(private readonly accountMongoRepository: IAccountRepository) {}

  async run(account: AccountType) {
    const accounts =
      await this.accountMongoRepository.findByProviderBankAccountIdAndAssetCode(
        account.accountId,
        account.assetCode,
      );
    if (accounts) {
      throw new AccountFound();
    }

    const newAccout = Account.newAccount({
      accountId: account.accountId,
      providerBankId: account.providerBankId,
      assetCode: account.assetCode,
      accountType: account.accountType,
    });
    await this.accountMongoRepository.upsert(newAccout);
    logger.info(`Account successfully registered`);
  }
}
