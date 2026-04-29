import { Address } from "src/Shared/domain/types/AddressContactData.type";
import { OriginAccount } from "../../../Account/domain/enums/OriginAccount.enum";
import { RelationshipConsumer } from "../enums/RelationshipConsumer.enum";

export type WalletInformationDTO = {
  assetCode: string;
  assetId: string;
  address: string;
  relationshipConsumer: RelationshipConsumer;
  originAccount: OriginAccount;
  institutionName?: string;
  institutionAddress?: Address;
};
