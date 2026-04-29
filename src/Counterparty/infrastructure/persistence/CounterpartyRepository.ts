import { ICounterpartyRepository } from "../../domain/interfaces/CounterpartyRepository.interface";
import { Counterparty } from "../../domain/Counterparty.abstract";
import { CounterpartyType } from "../../domain/enums/CounterpartyType.enum";
import { CounterpartyStatus } from "../../domain/enums/CounterpartyStatus.enum";
import {
  Criteria,
  MongoClientFactory,
  MongoRepository,
  Paginate,
} from "../../../Shared";
import { CounterpartyAsset } from "../../domain/CounterpartyAsset";
import { CounterpartyAchPab } from "../../domain/CounterpartyAchPab";
import { CounterpartyBank } from "../../domain/CounterpartyBank";

export class CounterpartyRepository
  extends MongoRepository<Counterparty>
  implements ICounterpartyRepository
{
  private static _instance: CounterpartyRepository;

  constructor() {
    super(MongoClientFactory.createClient());
  }

  public static instance(): CounterpartyRepository {
    if (this._instance) {
      return this._instance;
    }

    this._instance = new CounterpartyRepository();
    return this._instance;
  }

  async delete(counterpartyId: string): Promise<void> {
    const collection = await this.collection();
    await collection.deleteMany({ counterpartyId });
  }

  collectionName(): string {
    return "counterparty";
  }

  async findByClientIdAndCounterpartyType(
    clientId: string,
    counterpartyTypes: CounterpartyType,
  ): Promise<Paginate<Counterparty> | undefined> {
    const collection = await this.collection();
    const result = await collection
      .find({
        clientId,
        counterpartyTypes,
      })
      .toArray();

    if (!result) {
      return undefined;
    }

    result.map((r) => {
      if (r.counterpartyType === CounterpartyType.CRYPTO) {
        CounterpartyAsset.fromPrimitives(r._id.toString(), r);
      } else {
        CounterpartyBank.fromPrimitives(r._id.toString(), r);
      }
    });

    return Promise.resolve(undefined);
  }

  async findByCounterpartyId(
    counterpartyId: string,
  ): Promise<Counterparty | undefined> {
    const collection = await this.collection();

    const result = await collection.findOne({
      counterpartyId,
    });

    if (!result) {
      return undefined;
    }

    if (result.counterpartyType === CounterpartyType.CRYPTO) {
      return CounterpartyAsset.fromPrimitives(result._id.toString(), result);
    }

    if (result.achInstructions) {
      return CounterpartyAchPab.fromPrimitives(result._id.toString(), result);
    }

    return CounterpartyBank.fromPrimitives(result._id.toString(), result);
  }

  async findByCounterpartyIdAndAssetCode(
    counterpartyId: string,
    assetCode: string,
  ): Promise<Counterparty | undefined> {
    const collection = await this.collection();

    const result = await collection.findOne({
      counterpartyId,
      assetCode,
    });

    if (!result) {
      return undefined;
    }

    if (result.counterpartyType === CounterpartyType.CRYPTO) {
      return CounterpartyAsset.fromPrimitives(result._id.toString(), result);
    }

    if (result.achInstructions) {
      return CounterpartyAchPab.fromPrimitives(result._id.toString(), result);
    }

    return CounterpartyBank.fromPrimitives(result._id.toString(), result);
  }

  async list(criterias: Criteria): Promise<Paginate<Counterparty> | undefined> {
    let document: any[] = await this.searchByCriteria<any>(criterias);

    document = document.map((d): Counterparty => {
      if (d.counterpartyType === CounterpartyType.CRYPTO) {
        return CounterpartyAsset.fromPrimitives(d._id.toString(), d);
      }

      if (d.achInstructions) {
        return CounterpartyAchPab.fromPrimitives(d._id.toString(), d);
      }

      return CounterpartyBank.fromPrimitives(d._id.toString(), d);
    });

    return this.buildPaginate<Counterparty>(document);
  }

  async upsert(counterparty: Counterparty): Promise<void> {
    await this.persist(counterparty.getId(), counterparty);
  }

  async findByClientIdAndAddressPayment(
    clientId: string,
    addressPayment: string,
  ): Promise<Counterparty | undefined> {
    const collection = await this.collection();
    const result = await collection.findOne({
      clientId: clientId,
      "informationWallet.address": addressPayment,
    });

    if (!result) {
      return undefined;
    }

    if (result.counterpartyType === CounterpartyType.CRYPTO) {
      return CounterpartyAsset.fromPrimitives(result._id.toString(), result);
    }

    return CounterpartyBank.fromPrimitives(result._id.toString(), result);
  }

  async findByCounterpartyIdAndAssetId(
    counterpartyId: string,
    assetId: string,
  ): Promise<Counterparty | undefined> {
    const collection = await this.collection();

    const result = await collection.findOne({
      counterpartyId,
      assetId,
    });

    if (!result) {
      return undefined;
    }

    if (result.counterpartyType === CounterpartyType.CRYPTO) {
      return CounterpartyAsset.fromPrimitives(result._id.toString(), result);
    }

    if (result.achInstructions) {
      return CounterpartyAchPab.fromPrimitives(result._id.toString(), result);
    }

    return CounterpartyBank.fromPrimitives(result._id.toString(), result);
  }

  async findMyCounterpartyByAssetCodeAndAccountId(
    accountId: string,
    assetId: string,
  ): Promise<Counterparty | undefined> {
    const collection = await this.collection();
    const result = await collection.findOne({
      accountId: accountId,
      assetId: assetId,
    });

    if (!result) {
      return undefined;
    }

    if (result.achInstructions) {
      console.log("achInstructions", result.achInstructions);
      return CounterpartyAchPab.fromPrimitives(result._id.toString(), result);
    }

    if (result.counterpartyType === CounterpartyType.CRYPTO) {
      return CounterpartyAsset.fromPrimitives(result._id.toString(), result);
    }

    return CounterpartyBank.fromPrimitives(result._id.toString(), result);
  }

  async findMyCounterpartyByAssetCodeAndAccountIdAsset(
    accountId: string,
    assetId: string,
  ): Promise<Counterparty | undefined> {
    const collection = await this.collection();
    const result = await collection.findOne({
      accountId: accountId,
      "informationWallet.assetId": assetId,
    });
    console.log("result", result);
    if (!result) {
      return undefined;
    }

    if (result.achInstructions) {
      console.log("achInstructions", result.achInstructions);
      return CounterpartyAchPab.fromPrimitives(result._id.toString(), result);
    }

    if (result.counterpartyType === CounterpartyType.CRYPTO) {
      return CounterpartyAsset.fromPrimitives(result._id.toString(), result);
    }

    return CounterpartyBank.fromPrimitives(result._id.toString(), result);
  }

  async getPending(): Promise<Counterparty[] | undefined> {
    const collection = await this.collection();
    const result = await collection
      .find({
        status: CounterpartyStatus.PENDING,
      })
      .toArray();

    if (!result) {
      return undefined;
    }

    return result.map((r) => {
      if (r.counterpartyType === CounterpartyType.CRYPTO) {
        return CounterpartyAsset.fromPrimitives(r._id.toString(), r);
      } else {
        return CounterpartyBank.fromPrimitives(r._id.toString(), r);
      }
    });
  }
}
