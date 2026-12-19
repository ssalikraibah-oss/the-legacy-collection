import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

export function GlobalFooter() {
  const t = useTranslations("footer");
  const common = useTranslations("common");
  const pages = useTranslations("pages");

  return (
    <footer className="site-footer">
      <div className="site-footer__cta">
        <p>{t("heading")}</p>
        <Link href="/contact">{pages("talkCta")} <span aria-hidden="true">↗</span></Link>
      </div>
      <div className="site-footer__grid">
        <div>
          <strong>{common("brand")}</strong>
          <p>{common("motto")}</p>
        </div>
        <div>
          <span>{t("offices")}</span>
          <p>{common("available")}</p>
        </div>
        <div>
          <Link href="/about">{common("about")}</Link>
          <Link href="/services">{common("services")}</Link>
          <Link href="/work">{common("work")}</Link>
          <Link href="/pricing">{common("pricing")}</Link>
          <Link href="/industries">{common("industries")}</Link>
          <Link href="/process">{common("process")}</Link>
          <Link href="/audit">{common("audit")}</Link>
          <Link href="/blog">{common("blog")}</Link>
          <Link href="/contact">{common("contact")}</Link>
          <Link href="/privacy">{common("privacy")}</Link>
          <Link href="/terms">{common("terms")}</Link>
        </div>
      </div>
      <div className="site-footer__legal">
        <span>© {common("brand")}. {common("rights")}</span>
        <span>{t("note")}</span>
      </div>
    </footer>
  );
}
