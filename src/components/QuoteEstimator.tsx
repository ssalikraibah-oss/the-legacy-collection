"use client";

import { useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import type { QuoteGroup } from "@/data/services";
import { CurrencyPrice } from "./CurrencyPrice";

export function QuoteEstimator({
  groups,
}: {
  groups: readonly QuoteGroup[];
}) {
  const t = useTranslations("pages");
  const [groupKey, setGroupKey] = useState(groups[0]?.key ?? "");
  const [selectedKeys, setSelectedKeys] = useState<string[]>([]);
  const group = groups.find((item) => item.key === groupKey) ?? groups[0];

  const selected = useMemo(
    () =>
      group?.options.filter((option) => selectedKeys.includes(option.key)) ??
      [],
    [group, selectedKeys],
  );
  const numericTotal = selected.reduce(
    (total, option) => total + (option.priceUsd ?? 0),
    0,
  );
  const hasCustomScope = selected.some((option) => option.custom);
  const monthly = selected.some((option) => option.interval === "month");

  const toggleOption = (key: string) => {
    setSelectedKeys((current) =>
      current.includes(key)
        ? current.filter((item) => item !== key)
        : [...current, key],
    );
  };

  return (
    <section className="quote-estimator">
      <div>
        <p className="kicker">QUOTE ESTIMATOR</p>
        <h2>BUILD AN INDICATIVE PROJECT ESTIMATE.</h2>
        <p>
          Select the scope that matches your current need. Numeric options use
          the central starting-price configuration.
        </p>
      </div>
      <div className="quote-estimator__panel">
        <label>
          <span>SELECT A SERVICE AREA</span>
          <select
            value={groupKey}
            onChange={(event) => {
              setGroupKey(event.target.value);
              setSelectedKeys([]);
            }}
          >
            {groups.map((item) => (
              <option key={item.key} value={item.key}>
                {item.name}
              </option>
            ))}
          </select>
        </label>

        <fieldset className="quote-estimator__options">
          <legend>SELECT THE REQUIRED SCOPE</legend>
          {group?.options.map((option) => (
            <label key={option.key}>
              <input
                type="checkbox"
                checked={selectedKeys.includes(option.key)}
                onChange={() => toggleOption(option.key)}
              />
              <span>
                <b>{option.name}</b>
                <small>
                  {option.priceUsd === null
                    ? "Custom quotation"
                    : `$${option.priceUsd.toLocaleString("en-US")}${
                        option.interval === "month" ? "/month" : ""
                      }`}
                </small>
              </span>
            </label>
          ))}
        </fieldset>

        <div className="quote-estimator__summary" aria-live="polite">
          <span>SELECTED SERVICES</span>
          {selected.length ? (
            <ul>
              {selected.map((option) => (
                <li key={option.key}>{option.name}</li>
              ))}
            </ul>
          ) : (
            <p>Select one or more options to begin.</p>
          )}
          {selected.length > 0 && (
            <>
              {numericTotal > 0 ? (
                <CurrencyPrice
                  baseUsd={numericTotal}
                  interval={monthly ? "month" : undefined}
                />
              ) : (
                <strong>Custom quotation required</strong>
              )}
              {hasCustomScope && (
                <p>
                  Custom-scope selections require a project review. The
                  displayed total covers only documented starting-price items.
                </p>
              )}
              <p>{t("startingPriceNote")}</p>
            </>
          )}
        </div>

        <Link className="button button--lime" href="/contact">
          {t("requestQuote")} <span>↗</span>
        </Link>
      </div>
    </section>
  );
}
