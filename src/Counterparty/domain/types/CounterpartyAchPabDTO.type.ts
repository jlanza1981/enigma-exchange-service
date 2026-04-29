import { InstructionsAchPabType } from "../../../Account/domain/types/InstructionsAchPab.type";
import { Address } from "src/Shared/domain/types/AddressContactData.type";
import { CounterpartyStatus } from "../enums/CounterpartyStatus.enum";

export type CounterpartyAchPabDTOType = {
  id?: string;
  assetId: string;
  counterpartyId: string;
  counterpartyType: string;
  accountId: string;
  status: CounterpartyStatus;
  achInstructions: InstructionsAchPabType;
  informationOwner: {
    name: string;
    address?: Address;
  };
};
