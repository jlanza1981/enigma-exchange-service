import { Address } from "src/Shared/domain/types/AddressContactData.type";
import { NetworkBank } from "../../../Banking/domain/enums/NetworkBank.enum";
import { InformationIntermediaryBankDTO } from "../../../Banking/domain/types/InformationIntermediaryBank.type";
import { CounterpartyProfileType } from "../enums/CounterpartyProfileType.enum";

export type CounterpartyBankDTO = {
  id?: string;
  assetId: string;
  accountNumber: string;
  counterpartyId: string;
  counterpartyType: string;
  accountId: string;
  routingNumber?: string;
  swiftCode?: string;
  profileType: CounterpartyProfileType;
  iban?: string;
  informationOwner: { name: string; address: Address };
  informationBank: {
    bankName: string;
    networkBank: NetworkBank;
    address: Address;
  };
  informationIntermediaryBank?: InformationIntermediaryBankDTO;
};
