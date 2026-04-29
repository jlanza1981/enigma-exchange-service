import { WithdrawalPurpose } from "../../Withdrawals/domain/enums/WithdrawalPurpose.enum";
import { WalletInformationDTO } from "../../Counterparty/domain/types/WalletInformation.type";
import { CounterpartyAsset } from "../../Counterparty/domain/CounterpartyAsset";
import { Account } from "../../Account/domain/Account";

export interface IBlockchainService {
  registerCounterpartyAsset(
    client: Account,
    informationOwner: {
      name: string;
      country: string;
    },
    informationWallet: WalletInformationDTO,
  ): Promise<CounterpartyAsset>;

  makeWithdrawal(
    instructionForDepositId: string,
    amount: number,
    counterparty: CounterpartyAsset,
    description: string,
    purpose: WithdrawalPurpose,
  ): Promise<string>;
}
