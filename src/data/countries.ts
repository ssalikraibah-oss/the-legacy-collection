import countries from "world-countries";

export type CountryOption = {
  code: string;
  name: string;
  flag: string;
  callingCode: string;
  currencyCode: string;
};

function callingCode(country: (typeof countries)[number]): string {
  const suffixes = country.idd.suffixes ?? [];
  if (suffixes.length === 1 && suffixes[0]) {
    return `${country.idd.root}${suffixes[0]}`;
  }
  return country.idd.root || "";
}

export const countryOptions: CountryOption[] = countries
  .map((country) => ({
    code: country.cca2,
    name: country.name.common,
    flag: country.flag,
    callingCode: callingCode(country),
    currencyCode: Object.keys(country.currencies)[0] ?? "USD",
  }))
  .sort((a, b) => a.name.localeCompare(b.name, "en"));
