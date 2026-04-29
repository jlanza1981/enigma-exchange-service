import { IBankingRepository } from "../../domain/interfaces/BankingRepository.interface";
import { MongoClientFactory, MongoRepository } from "../../../Shared";
import { BankingRails } from "../../domain/BankingRails";

export class BankingRepository
  extends MongoRepository<any>
  implements IBankingRepository
{
  private static _instance: BankingRepository;

  constructor() {
    super(MongoClientFactory.createClient());
  }

  public static instance(): BankingRepository {
    if (this._instance) {
      return this._instance;
    }

    this._instance = new BankingRepository();
    return this._instance;
  }

  collectionName(): string {
    return "supported_rails";
  }

  async findBankingRailByCountryCode(
    countryCode: string,
  ): Promise<BankingRails | undefined> {
    const collection = await this.collection();
    const result = await collection.findOne({ countryCode });
    if (!result) {
      return undefined;
    }

    return new BankingRails().fromPrimitives({ id: result._id, ...result });
  }
}
