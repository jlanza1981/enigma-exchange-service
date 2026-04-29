import { Asset } from "../Asset";
import { AssetClassification } from "../enums/AssetClassification.enum";

export interface IAssetRepository {
  findAssetByCode(
    code: string,
    providerAccountId: string,
  ): Promise<Asset | undefined>;

  findAssetById(assetId: string): Promise<Asset | undefined>;

  find(
    status: boolean,
    assetClassification?: AssetClassification,
  ): Promise<Asset[]>;

  upsert(asset: Asset): Promise<void>;
}
