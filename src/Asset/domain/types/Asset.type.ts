import { AssetClassification } from "../enums/AssetClassification.enum";

export type AssetType = {
  assetId: string;
  providerId: string;
  assetClassification?: AssetClassification;
  code: string;
  icon?: string;
  name: string;
  network: string;
  networkName?: string;
};
