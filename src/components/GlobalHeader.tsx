"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { GlobalPreferences } from "./GlobalPreferences";

export function GlobalHeader() {
  const t = useTranslations("common");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  return (
    <header className="site-header">
      <div className="site-header__bar">
        <Link href="/" className="brand" onClick={() => setOpen(false)}>
          <span className="brand__mark">L</span>
          <span>{t("brand")}</span>
        </Link>
        <button
          type="button"
          className="menu-button"
          aria-label={open ? t("close") : t("menu")}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen((current) => !current)}
        >
          <span />
          <span />
        </button>
        <nav className="site-nav" aria-label="Primary">
          <Link href="/">{t("home")}</Link>
          <Link href="/about">{t("about")}</Link>
          <Link href="/services">{t("services")}</Link>
          <Link href="/work">{t("work")}</Link>
          <Link href="/pricing">{t("pricing")}</Link>
          <Link href="/contact">{t("contact")}</Link>
        </nav>
        <div className="site-header__preferences">
          <GlobalPreferences />
        </div>
      </div>
      {open && (
        <div className="mobile-panel" id="mobile-navigation">
          <nav aria-label="Mobile">
            <Link href="/" onClick={() => setOpen(false)}>
              {t("home")}
            </Link>
            <Link href="/about" onClick={() => setOpen(false)}>
              {t("about")}
            </Link>
            <Link href="/services" onClick={() => setOpen(false)}>
              {t("services")}
            </Link>
            <Link href="/work" onClick={() => setOpen(false)}>
              {t("work")}
            </Link>
            <Link href="/pricing" onClick={() => setOpen(false)}>
              {t("pricing")}
            </Link>
            <Link href="/contact" onClick={() => setOpen(false)}>
              {t("contact")}
            </Link>
          </nav>
          <GlobalPreferences />
        </div>
      )}
    </header>
  );
}
