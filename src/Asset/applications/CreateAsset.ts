import { logger } from "../../app";
import { IAssetRepository } from "../domain/interfaces/AssetRepository.interface";
import { AssetType } from "../domain/types/Asset.type";
import { Asset } from "../domain/Asset";
import { AssetNotFound } from "../domain/exceptions/AssetFound";

export class CreateAsset {
  constructor(private readonly assetRepository: IAssetRepository) {}

  async run(asset: AssetType): Promise<void> {
    const assets = await this.assetRepository.findAssetById(asset.assetId);
    if (assets) {
      throw new AssetNotFound();
    }
    let newAsset = Asset.newAsset(asset);
    await this.assetRepository.upsert(newAsset);
    logger.info(`Asset registrado con exito`);
  }
}
