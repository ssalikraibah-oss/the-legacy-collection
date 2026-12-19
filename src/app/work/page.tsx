import { getTranslations } from "next-intl/server";
import { WorkGrid } from "@/components/WorkGrid";

export default async function Page() {
  const t = await getTranslations("work");

  return (
    <main className="page-shell">
      <section className="page-hero page-hero--split">
        <div>
          <p className="kicker">{t("eyebrow")}</p>
          <h1>{t("title")}</h1>
        </div>
        <p>{t("description")}</p>
      </section>
      <section className="work-portfolio">
        <WorkGrid />
      </section>
    </main>
  );
}
