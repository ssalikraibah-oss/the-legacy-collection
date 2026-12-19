"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import type { CountryOption } from "@/data/countries";
import type { CurrencyOption } from "@/data/currencies";

type CountrySource = "default" | "detected" | "manual";

type PreferenceContextValue = {
  countryCode: string;
  currencyCode: string;
  countrySource: CountrySource;
  countryOptions: CountryOption[];
  currencyOptions: CurrencyOption[];
  setCountryCode: (code: string) => void;
  setCurrencyCode: (code: string) => void;
};

const PreferenceContext = createContext<PreferenceContextValue | null>(null);

export function usePreferences() {
  const context = useContext(PreferenceContext);
  if (!context) {
    throw new Error("usePreferences must be used within GlobalProvider");
  }
  return context;
}

export function GlobalProvider({
  children,
  countryOptions,
  currencyOptions,
}: {
  children: ReactNode;
  countryOptions: CountryOption[];
  currencyOptions: CurrencyOption[];
}) {
  const [countryCode, setCountryCodeState] = useState("BH");
  const [currencyCode, setCurrencyCodeState] = useState("BHD");
  const [countrySource, setCountrySource] =
    useState<CountrySource>("default");

  useEffect(() => {
    const savedCountry = window.localStorage.getItem("legacy-country");
    const savedCurrency = window.localStorage.getItem("legacy-currency");
    let initialCountry = countryOptions.find(
      (country) => country.code === savedCountry,
    );

    let source: CountrySource = "default";
    if (!initialCountry) {
      const browserRegion = new Intl.Locale(navigator.language).region;
      initialCountry = countryOptions.find(
        (country) => country.code === browserRegion,
      );
      source = initialCountry ? "detected" : "default";
    } else {
      source = "manual";
    }

    const detectedCountry =
      initialCountry ??
      countryOptions.find((country) => country.code === "BH");
    const savedCurrencyOption = currencyOptions.find(
      (currency) => currency.code === savedCurrency,
    );
    const nextCurrency =
      savedCurrencyOption?.code ?? detectedCountry?.currencyCode ?? "BHD";

    const frame = window.requestAnimationFrame(() => {
      setCountrySource(source);
      setCountryCodeState(detectedCountry?.code ?? "BH");
      setCurrencyCodeState(nextCurrency);
    });

    return () => window.cancelAnimationFrame(frame);
  }, [countryOptions, currencyOptions]);

  useEffect(() => {
    document.documentElement.lang = "en";
    document.documentElement.dir = "ltr";
  }, []);

  const setCountryCode = (code: string) => {
    if (!countryOptions.some((country) => country.code === code)) return;
    setCountryCodeState(code);
    setCountrySource("manual");
    window.localStorage.setItem("legacy-country", code);
  };

  const setCurrencyCode = (code: string) => {
    if (!currencyOptions.some((currency) => currency.code === code)) return;
    setCurrencyCodeState(code);
    window.localStorage.setItem("legacy-currency", code);
  };

  const value = {
    countryCode,
    currencyCode,
    countrySource,
    countryOptions,
    currencyOptions,
    setCountryCode,
    setCurrencyCode,
  };

  return (
    <PreferenceContext.Provider value={value}>
      {children}
    </PreferenceContext.Provider>
  );
}
