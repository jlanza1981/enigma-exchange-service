import { AggregateRoot } from "../../Shared/domain/AggregateRoot";
import { AssetClassification } from "./enums/AssetClassification.enum";

export class Asset extends AggregateRoot {
  private id?: string;
  private assetId: string;
  private providerId: string;
  private assetClassification?: AssetClassification;
  private code: string;
  private icon: string;
  private name: string;
  private network: string;
  private networkName?: string;

  static newAsset(Tasset): Asset {
    const a: Asset = new Asset();
    a.assetId = Tasset.assetId;
    a.assetClassification = Tasset.assetClassification;
    a.code = Tasset.code;
    a.icon = Tasset.icon;
    a.name = Tasset.name;
    a.network = Tasset.network;
    a.networkName = Tasset.networkName;
    a.providerId = Tasset.providerId;

    return a;
  }

  static fromPrimitives(id: string, plainData: any): Asset {
    const a: Asset = new Asset();
    a.id = id;
    a.assetId = plainData.assetId;
    a.assetClassification = plainData.assetClassification;
    a.code = plainData.code;
    a.icon = plainData.icon;
    a.name = plainData.name;
    a.network = plainData.network;
    a.networkName = plainData.networkName;
    a.providerId = plainData.providerId;
    return a;
  }

  getId(): string {
    return this.id;
  }

  getAssetId() {
    return this.assetId;
  }

  getAssetCode(): string {
    return this.code;
  }

  getName(): string {
    return this.name;
  }

  getNetworkInformation() {
    return { name: this.networkName, network: this.network };
  }

  getIcon(): string {
    return this.icon;
  }

  isCryptoAsset(): boolean {
    return this.code !== "USD";
  }

  getAssetClassification() {
    return this.assetClassification;
  }

  toPrimitives(): any {
    return {
      id: this.id,
      assetId: this.assetId,
      assetClassification: this.assetClassification,
      code: this.code,
      icon: this.icon,
      name: this.name,
      network: this.network,
      networkName: this.networkName,
      providerId: this.providerId,
    };
  }
}
