"use client";

import { useState, type FormEvent } from "react";
import {
  AsYouType,
  isSupportedCountry,
  isValidPhoneNumber,
} from "libphonenumber-js";
import { useTranslations } from "next-intl";
import { usePreferences } from "./GlobalProvider";
import { SearchableSelect } from "./SearchableSelect";

function PhoneField({
  value,
  countryCode,
  onChange,
}: {
  value: string;
  countryCode: string;
  onChange: (value: string) => void;
}) {
  const supportedCountry = isSupportedCountry(countryCode)
    ? countryCode
    : "US";

  return (
    <input
      type="tel"
      name="phone"
      inputMode="tel"
      autoComplete="tel"
      value={value}
      required
      onChange={(event) =>
        onChange(new AsYouType(supportedCountry).input(event.target.value))
      }
    />
  );
}

export function ContactForm() {
  const t = useTranslations("contact");
  const serviceText = useTranslations("services");
  const {
    countryCode,
    countryOptions,
    setCountryCode,
  } = usePreferences();
  const [phone, setPhone] = useState("");
  const [phoneError, setPhoneError] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [success, setSuccess] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const supportedCountry = isSupportedCountry(countryCode)
    ? countryCode
    : "US";

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formElement = event.currentTarget;
    setSubmitting(true);
    setSubmitError("");
    setSuccess(false);

    if (!isValidPhoneNumber(phone, supportedCountry)) {
      setPhoneError(true);
      setSubmitting(false);
      return;
    }
    setPhoneError(false);

    const form = new FormData(formElement);
    const payload = Object.fromEntries(form.entries());
    payload.country = countryCode;
    payload.requestId = crypto.randomUUID();

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!response.ok) {
        const body = (await response.json().catch(() => null)) as
          | { error?: string }
          | null;
        if (body?.error === "Contact delivery is not configured") {
          setSubmitError(t("deliveryUnavailable"));
        } else {
          setSubmitError(t("submissionError"));
        }
        return;
      }
      setSuccess(true);
      formElement.reset();
      setPhone("");
    } catch {
      setSubmitError(t("submissionError"));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="form-grid">
        <label>
          <span>{t("name")} *</span>
          <input name="name" required autoComplete="name" />
        </label>
        <label>
          <span>{t("email")} *</span>
          <input name="email" type="email" required autoComplete="email" />
        </label>
        <label>
          <span>{t("phone")} *</span>
          <PhoneField
            value={phone}
            countryCode={countryCode}
            onChange={setPhone}
          />
          {phoneError && <small className="form-error">{t("phoneInvalid")}</small>}
        </label>
        <label>
          <span>{t("businessName")} *</span>
          <input name="businessName" required autoComplete="organization" />
        </label>
        <label>
          <span>{t("country")} *</span>
          <SearchableSelect
            label={t("country")}
            value={countryCode}
            placeholder={t("country")}
            options={countryOptions.map((country) => ({
              value: country.code,
              label: country.name,
              meta: country.callingCode,
              flag: country.flag,
            }))}
            onChange={setCountryCode}
          />
        </label>
        <label>
          <span>{t("service")}</span>
          <select name="service" required>
            <option value="websiteDevelopment">{serviceText("websiteDevelopment")}</option>
            <option value="socialManagement">{serviceText("socialManagement")}</option>
            <option value="brandingCreative">{serviceText("brandingCreative")}</option>
            <option value="contentCreation">{serviceText("contentCreation")}</option>
            <option value="digitalSetup">{serviceText("digitalSetup")}</option>
          </select>
        </label>
        <label>
          <span>{t("budget")}</span>
          <input name="budget" type="number" min="0" step="1" required />
        </label>
        <label>
          <span>{t("preferredContact")} *</span>
          <select name="preferredContact" required>
            <option value="email">{t("contactEmail")}</option>
            <option value="phone">{t("contactPhone")}</option>
            <option value="whatsapp">{t("contactWhatsApp")}</option>
          </select>
        </label>
        <label className="form-grid__wide">
          <span>{t("message")} *</span>
          <textarea name="message" rows={6} required />
        </label>
        <label className="honeypot" aria-hidden="true">
          <span>Company website</span>
          <input name="companyWebsite" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <p className="form-note">{t("privacyNote")}</p>
      {success && (
        <div className="form-success" role="status" aria-live="polite">
          <strong>{t("success")}</strong>
          <p>{t("successNext")}</p>
        </div>
      )}
      {submitError && <p className="form-error">{submitError}</p>}
      <button type="submit" className="button button--lime" disabled={submitting}>
        {submitting ? "..." : t("submit")} <span aria-hidden="true">↗</span>
      </button>
    </form>
  );
}
