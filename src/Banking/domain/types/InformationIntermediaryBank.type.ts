import { Address } from "src/Shared/domain/types/AddressContactData.type";

export type InformationIntermediaryBankDTO = {
  swiftCode: string;
  bankName: string;
  address: Address;
};
