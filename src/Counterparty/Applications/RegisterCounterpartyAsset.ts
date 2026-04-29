import { FinderBeneficiaryAssetByAddressAndClientId } from "./searches/FinderBeneficiaryAssetByAddressAndClientId";
import { IBlockchainService } from "../../Blockchain/interfaces/BlockchainService.interface";
import { IAccountRepository } from "../../Account/domain/interface/AccountRepository.interface";
import { BeneficiaryAssetRequest } from "../domain/types/BeneficiaryAssetRequest";
import { Account } from "../../Account/domain/Account";
import { logger } from "../../app";
import { ICounterpartyRepository } from "../domain/interfaces/CounterpartyRepository.interface";
import { Counterparty } from "../domain/Counterparty.abstract";

export class RegisterCounterpartyAsset {
  private findBeneficiaryByAddressAndClientId: FinderBeneficiaryAssetByAddressAndClientId;

  constructor(
    private readonly clientRepository: IAccountRepository,
    private readonly beneficiaryRepository: ICounterpartyRepository,
    private readonly apiBlockchain: IBlockchainService,
  ) {
    this.findBeneficiaryByAddressAndClientId =
      new FinderBeneficiaryAssetByAddressAndClientId(beneficiaryRepository);
  }

  async run(counterparty: BeneficiaryAssetRequest): Promise<void> {
    console.log("counterparty", counterparty);
    const client: Account = await this.clientRepository.findAByAccountId(
      counterparty.accountId,
    );

    const counterpartySerice: Counterparty =
      await this.apiBlockchain.registerCounterpartyAsset(
        client,
        counterparty.informationOwner,
        counterparty.informationWallet,
      );

    await this.beneficiaryRepository.upsert(counterpartySerice);
    logger.info(`Registro con existo`);
  }
}
