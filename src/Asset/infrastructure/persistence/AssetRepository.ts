import { IAssetRepository } from "../../domain/interfaces/AssetRepository.interface";
import { Asset } from "../../domain/Asset";
import { MongoClientFactory, MongoRepository } from "../../../Shared";
import { AssetClassification } from "../../domain/enums/AssetClassification.enum";

export class AssetRepository
  extends MongoRepository<Asset>
  implements IAssetRepository
{
  private static _instance: AssetRepository;

  constructor() {
    super(MongoClientFactory.createClient());
  }

  public static instance(): AssetRepository {
    if (this._instance) {
      return this._instance;
    }

    this._instance = new AssetRepository();
    return this._instance;
  }

  collectionName(): string {
    return "assets";
  }

  async findAssetByCode(
    code: string,
    providerAccountId: string,
  ): Promise<Asset | undefined> {
    const collection = await this.collection();
    const r = await collection.findOne({
      code: code,
      providerId: providerAccountId,
    });
    if (!r) {
      return undefined;
    }

    return Asset.fromPrimitives(r._id.toString(), r);
  }

  async findAssetById(assetId: string): Promise<Asset | undefined> {
    const collection = await this.collection();
    const r = await collection.findOne({ assetId: assetId });
    if (!r) {
      return undefined;
    }

    return Asset.fromPrimitives(r._id.toString(), r);
  }

  async find(
    status: boolean,
    assetClassification?: AssetClassification,
  ): Promise<Asset[]> {
    const collection = await this.collection();

    let filters: {
      active: boolean;
      assetClassification?: AssetClassification;
    } = {
      active: status,
    };
    if (assetClassification) {
      filters.assetClassification = assetClassification;
    }

    const result = await collection.find(filters).toArray();

    return result.map((r) => Asset.fromPrimitives(r._id.toString(), r));
  }

  async upsert(asset: Asset): Promise<void> {
    await this.persist(asset.getId(), asset);
  }
}
