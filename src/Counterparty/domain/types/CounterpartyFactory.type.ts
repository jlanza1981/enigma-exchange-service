import { CounterpartyType } from "../enums/CounterpartyType.enum";
import { NetworkBank } from "../../../Banking/domain/enums/NetworkBank.enum";
import { Address } from "src/Shared/domain/types/AddressContactData.type";
import { RelationshipConsumer } from "../enums/RelationshipConsumer.enum";
import { Account } from "../../../Account/domain/Account";

export type CounterpartyFactoryDTO = {
  type: CounterpartyType;
  account: Account;
  informationOwner: {
    name: string;
    address: {
      streetOne?: string;
      streetTwo?: string;
      postalCode?: string;
      city?: string;
      region?: string;
      country: string;
    };
  };
  informationBank?: {
    accountNumber: string;
    swiftCodeOrRoutingNumber: string;
    // type: TypeBankDetails;
    bankName: string;
    networkBank: NetworkBank;
    address: Address;
  };
  informationWallet?: {
    assetId: string;
    address: string;
    //originWallet: OriginWallet;
    institutionName?: string;
    institutionAddress?: Address;
    relationshipConsumer: RelationshipConsumer;
  };
};
