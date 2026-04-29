import { typeBankDetails } from "../../../Banking/domain/enums/TypeBankDetails.enum";
import { Address } from "src/Shared/domain/types/AddressContactData.type";
import { InformationIntermediaryBankDTO } from "../../../Banking/domain/types/InformationIntermediaryBank.type";
import { CounterpartyProfileType } from "../enums/CounterpartyProfileType.enum";

export type CounterpartyBankingRequest = {
  accountId: string;
  counterpartyId?: string;
  profileType: CounterpartyProfileType;
  informationBank: {
    typeBeneficiaryBankWithdrawal: typeBankDetails;
    accountNumber: string;
    bankName: string;
    swiftCode: string;
    routingNumber?: string;
    iban?: string;
    address: Address;
  };
  informationOwner: {
    name: string;
    address: Address;
  };
  informationIntermediaryBank?: InformationIntermediaryBankDTO;
};
