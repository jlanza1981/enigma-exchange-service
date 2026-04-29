import { WalletInformationDTO } from "./types/WalletInformation.type";

import { Account } from "../../Account/domain/Account";
import { CounterpartyProfileType } from "./enums/CounterpartyProfileType.enum";
import { Counterparty } from "./Counterparty.abstract";
import { CounterpartyStatus } from "./enums/CounterpartyStatus.enum";
import { CounterpartyType } from "./enums/CounterpartyType.enum";

export class CounterpartyAsset extends Counterparty {
  private informationWallet: WalletInformationDTO;
  private paymentAddress: string;

  static newCounterparty(
    counterpartyId: string,
    client: Account,
    ownerName: string,
    ownerCountry: string,
    informationWallet: WalletInformationDTO,
    profileType: CounterpartyProfileType,
    status: CounterpartyStatus,
    isInternal: boolean = false,
  ): CounterpartyAsset {
    const counterparty: CounterpartyAsset = new CounterpartyAsset();
    counterparty.counterpartyId = counterpartyId;
    counterparty.paymentAddress = informationWallet.address;
    counterparty.accountId = client.getAccountId();
    counterparty.setOwnerName(ownerName);
    counterparty.ownerCountry = ownerCountry;
    counterparty.counterpartyType = CounterpartyType.CRYPTO;
    counterparty.informationWallet = informationWallet;
    counterparty.assetId = informationWallet.assetId;
    counterparty.relationshipConsumer = informationWallet.relationshipConsumer;
    counterparty.createdAt = new Date();
    counterparty.isInternal = isInternal;
    counterparty.profileType = profileType;

    counterparty.status = status;

    return counterparty;
  }

  static fromPrimitives(id: string, data: any): CounterpartyAsset {
    const counterparty: CounterpartyAsset = new CounterpartyAsset();
    counterparty.id = id;

    counterparty.ownerName = data.informationOwner.name;
    counterparty.ownerCountry = data.informationOwner.country;
    counterparty.counterpartyType = CounterpartyType.CRYPTO;
    counterparty.informationWallet = data.informationWallet;
    counterparty.assetId = data.informationWallet.assetId;
    counterparty.counterpartyId = data.counterpartyId;

    counterparty.relationshipConsumer =
      data.informationWallet.relationshipConsumer;
    counterparty.createdAt = data.createdAt;

    counterparty.isInternal = data.isInternal === "S";
    counterparty.assetId = data.assetId;
    counterparty.profileType = data.profileType ?? "";
    counterparty.status = data.status;
    return counterparty;
  }

  getPaymentAddress(): string {
    return this.paymentAddress;
  }

  getInformationOwner(): { name: string; country: string } {
    return {
      name: this.ownerName,
      country: this.ownerCountry,
    };
  }

  getInformationWallet(): WalletInformationDTO {
    return this.informationWallet;
  }

  getName(): string {
    return this.ownerName;
  }

  toPrimitives(): any {
    return {
      id: this.id,
      counterpartyId: this.counterpartyId,
      counterpartyType: this.counterpartyType,
      accountId: this.accountId,
      assetCode: this.informationWallet.assetCode,
      informationOwner: this.getInformationOwner(),
      informationWallet: this.informationWallet,
      isInternal: this.isInternal === true ? "S" : "N",
      createdAt: this.createdAt,
      status: this.status,
    };
  }
}
