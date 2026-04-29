import { BankingRails } from "../BankingRails";

export interface IBankingRepository {
  findBankingRailByCountryCode(
    countryCode: string,
  ): Promise<BankingRails | undefined>;
}
