import { MongoClientFactory, MongoRepository } from "../../../Shared";
import { IExchangeRepository } from "../../domain/interfaces/ExchangeRepository.interface";
import { ExchangeStatus } from "../../domain/enums/ExchangeStatus.enum";
import { Exchange } from "../../domain/exchange";

export class ExchangeRepository
  extends MongoRepository<Exchange>
  implements IExchangeRepository
{
  private static _instance: ExchangeRepository;

  constructor() {
    super(MongoClientFactory.createClient());
  }

  public static instance(): ExchangeRepository {
    if (this._instance) {
      return this._instance;
    }

    this._instance = new ExchangeRepository();
    return this._instance;
  }

  collectionName(): string {
    return "exchanges";
  }

  async findExchangeById(exchangeId: string): Promise<Exchange> {
    const collection = await this.collection();
    const result: any = await collection.findOne({
      exchangeId: exchangeId,
      status: { $ne: ExchangeStatus.CANCELLED },
    });

    if (!result) {
      return undefined;
    }
    return Exchange.fromPrimitives(result._id.toString(), { ...result });
  }

  async upsert(exchange: Exchange): Promise<void> {
    await this.persist(exchange.getId(), exchange);
  }

  async findExchangeByStatus(status: ExchangeStatus): Promise<Exchange[]> {
    const collection = await this.collection();
    const result = await collection.find({ status: status }).toArray();
    return result.map((r) => Exchange.fromPrimitives(r._id.toString(), r));
  }

  async exchangesExpired(): Promise<Exchange[]> {
    const collection = await this.collection();
    const sevenSecondsAgo = new Date(Date.now() - 7500); // 7000 milliseconds = 7 seconds

    const results = await collection
      .find({
        createdAt: { $lt: sevenSecondsAgo },
        status: ExchangeStatus.REQUESTED,
      })
      .toArray();

    return results.map((r) => Exchange.fromPrimitives(r._id.toString(), r));
  }

  async findByExchangeByAssetcodeInProcessing(
    status: ExchangeStatus,
    assetCodeDestination: string,
  ): Promise<Exchange[]> {
    const collection = await this.collection();
    const result = await collection
      .find({
        status: status,
        "destinationDetails.assetCode": assetCodeDestination,
      })
      .sort({ createdAt: -1 })
      .toArray();
    return result.map((r) => Exchange.fromPrimitives(r._id.toString(), r));
  }

  async findByExchangeByAssetcodeInProcessingSource(
    status: ExchangeStatus,
    assetCode: string,
  ): Promise<Exchange[]> {
    const collection = await this.collection();
    const result = await collection
      .find({ status: status, "sourceDetails.assetCode": assetCode })
      .toArray();
    return result.map((r) => Exchange.fromPrimitives(r._id.toString(), r));
  }

  async findByExchangeByIds(exchangeId: string[]): Promise<Exchange[]> {
    const collection = await this.collection();
    const filter = { exchangeId: { $in: exchangeId } };
    const result = await collection.find(filter).toArray();

    return result.map((r) => Exchange.fromPrimitives(r._id.toString(), r));
  }

  async updateExchangeByIds(
    exchanges: Exchange[],
    status: ExchangeStatus,
  ): Promise<void> {
    const collection = await this.collection();

    const exchangeIds = exchanges.map((e) => e.getExchangeId());

    await collection.updateMany(
      { exchangeId: { $in: exchangeIds } },
      {
        $set: {
          status: status,
        },
      },
    );
  }
}
