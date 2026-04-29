import { MongoClientFactory, MongoRepository } from "../../../Shared";
import { IProvidersRepository } from "../../domain/interfaces/ProvidersRepository.interface";
import { Providers } from "../../domain/Providers";

export class ProvidersRepository
  extends MongoRepository<Providers>
  implements IProvidersRepository
{
  private static _instance: ProvidersRepository;

  constructor() {
    super(MongoClientFactory.createClient());
  }

  public static instance(): ProvidersRepository {
    if (this._instance) {
      return this._instance;
    }
    this._instance = new ProvidersRepository();
    return this._instance;
  }

  collectionName(): string {
    return "providers";
  }

  async findByProviders(): Promise<Providers[]> {
    const collection = await this.collection();
    const result = await collection.find().toArray();
    return result.map((r) => Providers.fromPrimitives(r._id.toString(), r));
  }

  async findProvidersById(providersId: string): Promise<Providers> {
    const collection = await this.collection();
    const result: any = await collection.findOne({ providerId: providersId });

    if (!result) {
      return undefined;
    }
    return Providers.fromPrimitives(result._id.toString(), { ...result });
  }

  async upsert(providers: Providers): Promise<void> {
    await this.persist(providers.getId(), providers);
  }
}
