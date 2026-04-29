import { BankingRails } from "../../../../Banking/domain/BankingRails";
import { InformationBankDTO } from "../../../../Banking/domain/types/InformationBank.type";
import { NetworkBank } from "../../../../Banking/domain/enums/NetworkBank.enum";

export default (
  bankingRails: BankingRails,
  counterparty: InformationBankDTO,
): any => {
  const accountInformation = {
    type: "CHECKING",
    asset_type_id: bankingRails.getAssetCountry(),

    institution_name: counterparty.bankName,
    institution_address: {
      address_line1: counterparty.address.streetOne,
      address_line2: counterparty.address.streetTwo,
      address_line3: "",
      city: counterparty.address.city,
      state: counterparty.address.region,
      postal_code: counterparty.address.postalCode,
      country_code: counterparty.address.country,
    },
  };
  counterparty.address.country === "MX"
    ? (accountInformation["clabe"] = counterparty.accountNumber)
    : (accountInformation["account_number"] = counterparty.accountNumber);
  if (
    NetworkBank.SWIFT === counterparty.networkBank &&
    counterparty.address.country !== "MX"
  ) {
    return {
      ...accountInformation,
      swift_bic: counterparty.swiftCode,
      iban: counterparty.IBANOrRoutingNumber,
    };
  }
  if (
    NetworkBank.SWIFT === counterparty.networkBank &&
    counterparty.address.country === "MX"
  ) {
    return {
      ...accountInformation,
      swift_bic: counterparty.swiftCode,
    };
  }

  return {
    ...accountInformation,
    routing_number: counterparty.IBANOrRoutingNumber,
  };
};
