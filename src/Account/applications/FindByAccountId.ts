import { AccountNotFound } from "../domain/exceptions/AccountNotFound";
import { Account } from "../domain/Account";
import { IAccountRepository } from "../domain/interface/AccountRepository.interface";

export class FindByAccountId {
  constructor(private readonly accountRepository: IAccountRepository) {}

  async run(accountId: string): Promise<Account> {
    const account = await this.accountRepository.findAByAccountId(accountId);
    if (!account) {
      throw new AccountNotFound();
    }
    return account;
  }
}
