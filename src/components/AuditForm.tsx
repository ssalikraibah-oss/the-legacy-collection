"use client";

import { useState, type FormEvent } from "react";
import {
  AsYouType,
  isSupportedCountry,
  isValidPhoneNumber,
} from "libphonenumber-js";
import { usePreferences } from "./GlobalProvider";
import { SearchableSelect } from "./SearchableSelect";

export function AuditForm() {
  const {
    countryCode,
    countryOptions,
    setCountryCode,
  } = usePreferences();
  const [phone, setPhone] = useState("");
  const [phoneError, setPhoneError] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(false);
  const [success, setSuccess] = useState(false);
  const supportedCountry = isSupportedCountry(countryCode)
    ? countryCode
    : "BH";

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formElement = event.currentTarget;
    setSubmitting(true);
    setError(false);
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

    try {
      const response = await fetch("/api/audit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!response.ok) throw new Error("Audit request unavailable");
      setSuccess(true);
      formElement.reset();
      setPhone("");
    } catch {
      setError(true);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="contact-form audit-form" onSubmit={handleSubmit}>
      <p className="audit-form__notice">
        This is a request for a manual review. An automated audit is not
        performed.
      </p>
      <div className="form-grid">
        <label>
          <span>BUSINESS NAME *</span>
          <input name="businessName" required autoComplete="organization" />
        </label>
        <label>
          <span>INDUSTRY *</span>
          <select name="industry" required>
            <option value="restaurant">Restaurants & cafés</option>
            <option value="hospitality">Hotels & hospitality</option>
            <option value="tourism">Tourism & travel</option>
            <option value="retail">Retail & e-commerce</option>
            <option value="fashion">Beauty & fashion</option>
            <option value="entertainment">Entertainment & recreation</option>
            <option value="startup">Startup & entrepreneur</option>
            <option value="professional">Professional services</option>
            <option value="other">Other</option>
          </select>
        </label>
        <label>
          <span>COUNTRY / TERRITORY *</span>
          <SearchableSelect
            label="Country / territory"
            value={countryCode}
            placeholder="Search"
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
          <span>WEBSITE</span>
          <input name="website" type="url" placeholder="https://" />
        </label>
        <label>
          <span>INSTAGRAM</span>
          <input name="instagram" type="url" placeholder="https://" />
        </label>
        <label>
          <span>FACEBOOK</span>
          <input name="facebook" type="url" placeholder="https://" />
        </label>
        <label>
          <span>TIKTOK</span>
          <input name="tiktok" type="url" placeholder="https://" />
        </label>
        <label>
          <span>WHATSAPP BUSINESS STATUS *</span>
          <select name="whatsappStatus" required>
            <option value="notSetUp">Not set up</option>
            <option value="basic">Basic setup</option>
            <option value="active">Active and in use</option>
            <option value="notSure">Not sure</option>
          </select>
        </label>
        <label className="form-grid__wide">
          <span>BUSINESS CHALLENGES *</span>
          <textarea name="challenges" rows={5} required />
        </label>
        <label>
          <span>CONTACT NAME *</span>
          <input name="contactName" required autoComplete="name" />
        </label>
        <label>
          <span>EMAIL *</span>
          <input name="email" type="email" required autoComplete="email" />
        </label>
        <label>
          <span>PHONE NUMBER *</span>
          <input
            type="tel"
            name="phone"
            inputMode="tel"
            autoComplete="tel"
            value={phone}
            required
            onChange={(event) =>
              setPhone(
                new AsYouType(supportedCountry).input(event.target.value),
              )
            }
          />
          {phoneError && (
            <small className="form-error">
              Enter a valid international phone number.
            </small>
          )}
        </label>
        <label>
          <span>PREFERRED CONTACT METHOD *</span>
          <select name="preferredContact" required>
            <option value="email">Email</option>
            <option value="phone">Phone call</option>
            <option value="whatsapp">WhatsApp</option>
          </select>
        </label>
        <label className="honeypot" aria-hidden="true">
          <span>Company website</span>
          <input name="companyWebsite" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      {success && (
        <div className="form-success" role="status" aria-live="polite">
          <strong>Your audit request has been delivered.</strong>
          <p>
            We will review the details and follow up using your preferred
            contact method.
          </p>
        </div>
      )}
      {error && (
        <p className="form-error">
          The audit request could not be submitted. Please try again later.
        </p>
      )}
      <button
        type="submit"
        className="button button--lime"
        disabled={submitting}
      >
        {submitting ? "..." : "REQUEST MY DIGITAL AUDIT"} <span>↗</span>
      </button>
    </form>
  );
}
