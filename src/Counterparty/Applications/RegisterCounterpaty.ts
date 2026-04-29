import { BankingRails } from "../../Banking/domain/BankingRails";
import { typeBankDetails } from "../../Banking/domain/enums/TypeBankDetails.enum";
import { NetworkBank } from "../../Banking/domain/enums/NetworkBank.enum";
import { CounterpartyBank } from "../domain/CounterpartyBank";
import { logger } from "../../app";
import { CounterpartyBankingRequest } from "../domain/types/CounterpartyBankingRequest";
import { Account } from "../../Account/domain/Account";
import { AccountNotFound } from "../../Account/domain/exceptions/AccountNotFound";
import { IAccountRepository } from "../../Account/domain/interface/AccountRepository.interface";
import { IBankingRepository } from "../../Banking/domain/interfaces/BankingRepository.interface";
import { ICounterpartyRepository } from "../domain/interfaces/CounterpartyRepository.interface";
import { IBankingService } from "../../Banking/domain/interfaces/BankingService.interface";

export class RegisterCounterpaty {
  constructor(
    private readonly clientRepository: IAccountRepository,
    private readonly counterpartyRepository: ICounterpartyRepository,
    private readonly bankingRepository: IBankingRepository,
    private readonly apiBanking: IBankingService,
  ) {}

  async run(counterparty: CounterpartyBankingRequest) {
    const client: Account = await this.clientRepository.findAByAccountId(
      counterparty.accountId,
    );

    if (!client) {
      throw new AccountNotFound();
    }

    const bankingRail: BankingRails =
      await this.bankingRepository.findBankingRailByCountryCode(
        counterparty.informationBank.address.country,
      );

    const informationBankDTO = {
      ...counterparty.informationBank,
      networkBank:
        counterparty.informationBank.typeBeneficiaryBankWithdrawal ===
        typeBankDetails.NATIONAL
          ? NetworkBank.WIRE
          : NetworkBank.SWIFT,
      IBANOrRoutingNumber:
        counterparty.informationBank.typeBeneficiaryBankWithdrawal ===
        typeBankDetails.NATIONAL
          ? counterparty.informationBank.routingNumber
          : counterparty.informationBank.iban,
    };

    const counterpartyBank: CounterpartyBank =
      await this.apiBanking.registerCounterpartyBank(
        client,
        counterparty.informationOwner,
        bankingRail,
        informationBankDTO,
        counterparty.profileType,
        counterparty.informationIntermediaryBank,
      );

    await this.counterpartyRepository.upsert(counterpartyBank);
    if (counterparty.counterpartyId) {
      await this.counterpartyRepository.delete(counterparty.counterpartyId);
      logger.info(`Borrando counterpartyId ${counterparty.counterpartyId}`);
    }
    logger.info(`Beneficiario registrado con exito`);
  }
}
