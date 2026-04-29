import { Counterparty } from "../Counterparty.abstract";
import { CounterpartyType } from "../enums/CounterpartyType.enum";
import { Criteria, Paginate } from "../../../Shared";

export interface ICounterpartyRepository {
  upsert(counterparty: Counterparty): Promise<void>;

  findByClientIdAndCounterpartyType(
    clientId: string,
    counterpartyType: CounterpartyType,
  ): Promise<Paginate<Counterparty> | undefined>;

  findByClientIdAndAddressPayment(
    clientId: string,
    addressPayment: string,
  ): Promise<Counterparty | undefined>;

  findByCounterpartyId(
    counterpartyId: string,
  ): Promise<Counterparty | undefined>;

  findByCounterpartyIdAndAssetCode(
    counterpartyId: string,
    assetId: string,
  ): Promise<Counterparty | undefined>;

  findMyCounterpartyByAssetCodeAndAccountId(
    accountId: string,
    assetCode: string,
  ): Promise<Counterparty | undefined>;

  findMyCounterpartyByAssetCodeAndAccountIdAsset(
    accountId: string,
    assetId: string,
  ): Promise<Counterparty | undefined>;

  delete(counterpartyId: string): Promise<void>;

  list(criteria: Criteria): Promise<Paginate<Counterparty> | undefined>;

  getPending(): Promise<Counterparty[] | undefined>;
}
