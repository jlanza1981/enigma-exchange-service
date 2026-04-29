import rails from "../../rails";

export const FindCounterpartyType = (
  countryCode: string,
): string | undefined => {
  const country = rails().find((c: any) => c.country_code === countryCode);
  return country?.counterpartyType;
};
