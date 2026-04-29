import { WalletInformationDTO } from "./WalletInformation.type";

export type BeneficiaryAssetRequest = {
  accountId: string;
  informationWallet: WalletInformationDTO;
  informationOwner: {
    name: string;
    country: string;
  };
};
