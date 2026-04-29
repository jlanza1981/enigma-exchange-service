import { MongoClientFactory, MongoRepository } from "../../../Shared";
import { IInstrumentRepository } from "../../domain/interfaces/InstrumentRepository.interface";
import { Instrument } from "../../domain/Instrument";

export class InstrumentRepository
  extends MongoRepository<Instrument>
  implements IInstrumentRepository
{
  private static _instance: InstrumentRepository;

  constructor() {
    super(MongoClientFactory.createClient());
  }

  public static instance(): InstrumentRepository {
    if (this._instance) {
      return this._instance;
    }
    this._instance = new InstrumentRepository();
    return this._instance;
  }

  collectionName(): string {
    return "instrument";
  }

  async upsert(instruments: Instrument): Promise<void> {
    await this.persist(instruments.getId(), instruments);
  }

  async findListInstruments(): Promise<Instrument[]> {
    const collection = await this.collection();
    const result = await collection.find().toArray();
    return result.map((r) => Instrument.fromPrimitives(r._id.toString(), r));
  }

  async findInstrumentByCodeAndProvider(
    instrumentCode: string,
    providerId: string,
  ): Promise<Instrument> {
    const collection = await this.collection();
    const result: any = await collection.findOne({
      instrument: instrumentCode,
      liquidityProviderId: providerId,
    });

    if (!result) {
      return undefined;
    }
    return Instrument.fromPrimitives(result._id.toString(), { ...result });
  }
}
