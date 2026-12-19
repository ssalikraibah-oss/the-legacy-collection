"use client";

import { useTranslations } from "next-intl";
import { usePreferences } from "./GlobalProvider";
import { SearchableSelect } from "./SearchableSelect";

export function GlobalPreferences() {
  const t = useTranslations("common");
  const {
    countryCode,
    currencyCode,
    countrySource,
    countryOptions,
    currencyOptions,
    setCountryCode,
    setCurrencyCode,
  } = usePreferences();

  return (
    <div className="global-preferences">
      <SearchableSelect
        label={t("country")}
        value={countryCode}
        placeholder={t("search")}
        options={countryOptions.map((country) => ({
          value: country.code,
          label: country.name,
          meta: country.callingCode,
          flag: country.flag,
        }))}
        onChange={setCountryCode}
      />
      <SearchableSelect
        label={t("currency")}
        value={currencyCode}
        placeholder={t("search")}
        options={currencyOptions.map((currency) => ({
          value: currency.code,
          label: currency.code,
          meta: currency.name,
        }))}
        onChange={setCurrencyCode}
      />
      <span className="global-preferences__source" title={countrySource}>
        {countrySource === "detected" ? t("detected") : t("manual")}
      </span>
    </div>
  );
}
