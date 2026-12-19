import { data as currencyData } from "currency-codes";

export type CurrencyOption = {
  code: string;
  name: string;
  digits: number;
  symbol: string;
};

function currencySymbol(code: string): string {
  try {
    const part = new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: code,
      currencyDisplay: "narrowSymbol",
      maximumFractionDigits: 0,
    })
      .formatToParts(0)
      .find((item) => item.type === "currency");
    return part?.value ?? code;
  } catch {
    return code;
  }
}

export const currencyOptions: CurrencyOption[] = currencyData
  .filter((item) => item.code && item.currency)
  .map((item) => ({
    code: item.code,
    name: item.currency,
    digits: item.digits,
    symbol: currencySymbol(item.code),
  }))
  .sort((a, b) => a.code.localeCompare(b.code));
