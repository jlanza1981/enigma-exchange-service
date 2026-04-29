import { BankingRails } from "../BankingRails";
import { InformationBankDTO } from "../types/InformationBank.type";
import { InformationIntermediaryBankDTO } from "../types/InformationIntermediaryBank.type";
import { CounterpartyBank } from "../../../Counterparty/domain/CounterpartyBank";
import { WithdrawalPurpose } from "../../../Withdrawals/domain/enums/WithdrawalPurpose.enum";
import { Account } from "../../../Account/domain/Account";
import { Address } from "../../../Shared/";
import { CounterpartyProfileType } from "../../../Counterparty/";

export interface IBankingService {
  registerCounterpartyBank(
    client: Account,
    informationOwner: {
      name: string;
      address: Address;
    },
    bankingRails: BankingRails,
    informationBank: InformationBankDTO,
    profileType: CounterpartyProfileType,
    informationIntermediaryBank?: InformationIntermediaryBankDTO,
  ): Promise<CounterpartyBank>;

  makeWithdrawal(
    sourceWalletId: string,
    amount: number,
    counterparty: CounterpartyBank,
    description: string,
    purpose: WithdrawalPurpose,
  ): Promise<string>;

  getCounterpartyById(counterpartyId: string);

  internalTransfer(
    sourceWalletId: string,
    destinationWalletId: string,
    amount: number,
    description?: string,
  ): Promise<string>;
}
