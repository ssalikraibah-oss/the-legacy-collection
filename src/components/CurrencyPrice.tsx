"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { usePreferences } from "./GlobalProvider";

type RateResponse = {
  rate?: number;
  date?: string;
  provider?: string;
};

export function CurrencyPrice({
  baseUsd,
  interval,
}: {
  baseUsd: number;
  interval?: "month";
}) {
  const t = useTranslations("services");
  const { currencyCode, currencyOptions } = usePreferences();
  const [rateState, setRateState] = useState({
    currency: "USD",
    rate: 1,
    updated: undefined as string | undefined,
    unavailable: false,
  });

  useEffect(() => {
    let active = true;

    if (currencyCode === "USD") {
      return;
    }

    fetch(`/api/rates?currency=${encodeURIComponent(currencyCode)}`)
      .then(async (response) => {
        const data = (await response.json()) as RateResponse;
        if (!response.ok || !data.rate) throw new Error("Rate unavailable");
        return data;
      })
      .then((data) => {
        if (!active) return;
        setRateState({
          currency: currencyCode,
          rate: data.rate ?? 1,
          updated: data.date,
          unavailable: false,
        });
      })
      .catch(() => {
        if (!active) return;
        setRateState({
          currency: currencyCode,
          rate: 1,
          updated: undefined,
          unavailable: true,
        });
      });

    return () => {
      active = false;
    };
  }, [currencyCode]);

  const currency = currencyOptions.find(
    (option) => option.code === currencyCode,
  );
  const currentRate =
    rateState.currency === currencyCode
      ? rateState
      : { rate: 1, updated: undefined, unavailable: false };
  const digits = currency?.digits ?? 2;
  const displayCode = currentRate.unavailable ? "USD" : currencyCode;
  const displayDigits = currentRate.unavailable ? 2 : digits;
  const format = (amount: number, code: string, fractionDigits: number) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: code,
      minimumFractionDigits: fractionDigits,
      maximumFractionDigits: fractionDigits,
    }).format(amount);

  return (
    <div className="currency-price">
      <span>{t("basePrice")}</span>
      <strong>
        {format(baseUsd, "USD", 2)}
        {interval === "month" ? ` ${t("perMonth")}` : ""}
      </strong>
      <span>{t("displayPrice")}</span>
      <b>
        {format(baseUsd * currentRate.rate, displayCode, displayDigits)}
        {interval === "month" ? ` ${t("perMonth")}` : ""}
      </b>
      {currentRate.unavailable && (
        <small>{t("conversionUnavailable")}</small>
      )}
      {currentRate.updated && !currentRate.unavailable && (
        <small>
          {t("updated")}{" "}
          {new Intl.DateTimeFormat("en-US", { dateStyle: "medium" }).format(
            new Date(currentRate.updated),
          )}
        </small>
      )}
    </div>
  );
}
