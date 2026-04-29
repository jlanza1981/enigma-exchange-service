import { ICounterpartyRepository } from "../../domain/interfaces/CounterpartyRepository.interface";
import { Counterparty } from "../../domain/Counterparty.abstract";
import { Asset } from "../../../Asset";
import { Account } from "../../../Account/domain/Account";

export class SearchCounterpartyExternal {
  constructor(
    private readonly counterpartyRepository: ICounterpartyRepository,
  ) {}

  async run(
    account: Account,
    asset: Asset,
    fiat: boolean,
  ): Promise<Counterparty> {
    if (fiat) {
      return await this.counterpartyRepository.findMyCounterpartyByAssetCodeAndAccountId(
        account.getAccountId(),
        asset.getAssetId(),
      );
    }
    return await this.counterpartyRepository.findMyCounterpartyByAssetCodeAndAccountIdAsset(
      account.getAccountId(),
      asset.getAssetId(),
    );
  }
}
