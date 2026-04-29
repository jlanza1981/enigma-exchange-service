import { Transaction } from "../domain/Transaction";
import { ITransactionRepository } from "../domain/interfaces/TransactionRepository.interface";
import { TransactionType } from "../domain/enums/TransactionType.enum";
import { MongoClientFactory, MongoRepository } from "../../Shared/";

export class TransactionRepository
  extends MongoRepository<Transaction>
  implements ITransactionRepository
{
  private static _instance: TransactionRepository;

  constructor() {
    super(MongoClientFactory.createClient());
  }

  public static instance(): TransactionRepository {
    if (this._instance) {
      return this._instance;
    }

    this._instance = new TransactionRepository();
    return this._instance;
  }

  collectionName(): string {
    return "transactions";
  }

  async findTransactionByType(
    typeTransaction: TransactionType,
  ): Promise<Transaction[]> {
    const collection = await this.collection();
    const result = await collection
      .find({ providerId: typeTransaction })
      .toArray();
    return result.map((r) => Transaction.fromPrimitives(r._id.toString(), r));
  }

  async findTransactiontById(
    transactionId: string,
  ): Promise<Transaction | undefined> {
    const collection = await this.collection();
    const r = await collection.findOne({ transactionId: transactionId });
    if (!r) {
      return undefined;
    }

    return Transaction.fromPrimitives(r._id.toString(), r);
  }

  async findTransactiontByProviderId(
    providerId: string,
  ): Promise<Transaction[]> {
    const collection = await this.collection();
    const result = await collection.find({ providerId: providerId }).toArray();
    return result.map((r) => Transaction.fromPrimitives(r._id.toString(), r));
  }

  async upsert(transaction: Transaction): Promise<void> {
    await this.persist(transaction.getId(), transaction);
  }
}
