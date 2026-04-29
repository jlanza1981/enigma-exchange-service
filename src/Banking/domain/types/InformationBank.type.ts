import { Address } from "src/Shared/domain/types/AddressContactData.type";
import { NetworkBank } from "../enums/NetworkBank.enum";

export type InformationBankDTO = {
  accountNumber: string;
  swiftCode: string;
  IBANOrRoutingNumber: string;
  bankName: string;
  networkBank: NetworkBank;
  address: Address;
};
