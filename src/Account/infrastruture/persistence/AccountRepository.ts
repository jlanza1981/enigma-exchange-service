import { Account } from "../../domain/Account";
import { MongoClientFactory, MongoRepository } from "../../../Shared";
import { IAccountRepository } from "../../domain/interface/AccountRepository.interface";

export class AccountRepository
  extends MongoRepository<Account>
  implements IAccountRepository
{
  private static _instance: AccountRepository;

  constructor() {
    super(MongoClientFactory.createClient());
  }

  public static instance(): AccountRepository {
    if (this._instance) {
      return this._instance;
    }

    this._instance = new AccountRepository();
    return this._instance;
  }

  collectionName(): string {
    return "accounts";
  }

  async findAByAccountId(accountId: string): Promise<Account | undefined> {
    const collection = await this.collection();
    const r = await collection.findOne({ accountId });
    if (!r) {
      return undefined;
    }

    return Account.fromPrimitives(r._id.toString(), r);
  }

  async findByProviderBankId(
    providerAccountId: string,
  ): Promise<Account[] | undefined> {
    const collection = await this.collection();
    const result = await collection
      .find({ providerBankId: providerAccountId })
      .toArray();
    return result.map((r) => Account.fromPrimitives(r._id.toString(), r));
  }

  async findByProviderBankAccountIdAndAssetCode(
    AccountId: string,
    assetCode: string,
  ): Promise<Account | undefined> {
    const collection = await this.collection();
    const r = await collection.findOne({
      accountId: AccountId,
      assetCode: assetCode,
    });
    if (!r) {
      return undefined;
    }

    return Account.fromPrimitives(r._id.toString(), r);
  }

  async upsert(account: Account): Promise<void> {
    await this.persist(account.getId(), account);
  }
}
