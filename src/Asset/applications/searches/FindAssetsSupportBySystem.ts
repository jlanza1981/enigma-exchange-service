import { IAssetRepository } from "../../domain/interfaces/AssetRepository.interface";
import { Asset } from "../../domain/Asset";
import { AssetNotFound } from "../../domain/exceptions/AssetNotFound";
import { AssetClassification } from "../../domain/enums/AssetClassification.enum";

export class FindAssetsSupportBySystem {
  constructor(private readonly assetsRepository: IAssetRepository) {}

  async run(assetClassification?: AssetClassification): Promise<Asset[]> {
    const assets = await this.assetsRepository.find(true, assetClassification);

    if (assets === null) {
      throw new AssetNotFound();
    }

    return assets;
  }
}
