import { AggregateRoot } from "../../Shared/domain/AggregateRoot";

export class BankingRails extends AggregateRoot {
  private id?: string;
  private countryCode: string;
  private countryName: string;
  private assetCountry: string;
  private rails: Array<string>;
  private provider: string;
  private counterpartyType?: string;

  static newBankingRail(data: any): BankingRails {
    const rail = new BankingRails();
    rail.id = data.id;
    rail.countryCode = data.countryCode;
    rail.countryName = data.countryName;
    rail.assetCountry = data.assetCountry;
    rail.rails = data.rails;
    rail.counterpartyType = data.counterpartyType;

    return rail;
  }

  getId(): string {
    return this.id;
  }

  getCountryCode(): string {
    return this.countryCode;
  }

  getAssetCountry(): string {
    return this.assetCountry;
  }

  getCounterpartyType(): string | undefined {
    return this.counterpartyType;
  }

  fromPrimitives(data: any): BankingRails {
    const rail = new BankingRails();
    rail.id = data.id;
    rail.countryCode = data.countryCode;
    rail.countryName = data.countryName;
    rail.assetCountry = data.assetCountry;
    rail.rails = data.rails;
    rail.provider = data.provider;
    rail.counterpartyType = data.counterpartyType;

    return rail;
  }

  toPrimitives(): any {
    return {
      countryCode: this.countryCode,
      countryName: this.countryName,
      assetCountry: this.assetCountry,
      rails: this.rails,
      counterpartyType: this.counterpartyType,
    };
  }
}
