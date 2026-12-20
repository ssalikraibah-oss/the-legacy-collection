import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { assets } from "@/data/assets";
import {
  additionalOfferings,
  quoteEstimatorGroups,
  services,
} from "@/data/services";
import { workProjects } from "@/data/work";
import { serviceDetails } from "@/data/serviceDetails";
import { CurrencyPrice } from "./CurrencyPrice";
import { ContactForm } from "./ContactForm";
import { AuditForm } from "./AuditForm";
import { QuoteEstimator } from "./QuoteEstimator";

function MockupStage() {
  return (
    <div className="mockup-stage" aria-label="Creative digital presentation">
      <div className="mockup-stage__glow" />
      <div className="mockup mockup--desktop">
        <div className="mockup__bar"><i /><i /><i /></div>
        <div className="mockup__desktop-image">
          <Image src={assets.work[1].src} alt={assets.work[1].alt} fill sizes="40vw" />
        </div>
        <div className="mockup__caption">
          <span>ASTER / HOTEL COLLECTION</span>
          <strong>STAY<br />UNEXPECTED.</strong>
        </div>
      </div>
      <div className="mockup mockup--mobile">
        <div className="mockup__mobile-image">
          <Image src={assets.work[4].src} alt={assets.work[4].alt} fill sizes="16vw" />
        </div>
        <strong>EXPLORE<br />MORE</strong>
      </div>
      <div className="mockup mockup--campaign">
        <Image src={assets.work[3].src} alt={assets.work[3].alt} fill sizes="24vw" />
        <span>NEW<br />PERSPECTIVE</span>
      </div>
      <div className="mockup mockup--lime">
        <span>THE FUTURE<br />LOOKS DIFFERENT</span>
        <b>01</b>
      </div>
      <div className="mockup mockup--social">
        <span>FOLLOW<br />THE<br />SIGNAL</span>
        <i>↗</i>
      </div>
    </div>
  );
}

export function HomePage() {
  const t = useTranslations("pages");
  const serviceText = useTranslations("services");
  const industries = [
    "Restaurant",
    "Hotel",
    "Tourism",
    "Retail",
    "Fashion",
    "Entertainment",
    "Startup",
    "Professional",
  ];

  return (
    <main>
      <section className="home-hero">
        <div className="home-hero__copy">
          <p className="kicker">THE LEGACY COLLECTION / 2026</p>
          <h1>{t("homeHeadline")}</h1>
          <p className="home-hero__description">{t("homeDescription")}</p>
          <p className="international-positioning">{t("internationalPositioning")}</p>
          <div className="hero-actions">
            <Link className="button button--lime" href="/contact">
              {t("startProject")} <span>↗</span>
            </Link>
            <Link className="button button--ghost" href="/work">
              {t("exploreWork")} <span>→</span>
            </Link>
          </div>
        </div>
        <MockupStage />
        <div className="home-hero__ticker" aria-hidden="true">
          <span>STRATEGY</span><i /> <span>BRANDING</span><i />
          <span>WEBSITE</span><i /> <span>CONTENT</span><i />
          <span>CAMPAIGNS</span>
        </div>
      </section>

      <section className="selected-work">
        <div className="section-heading">
          <p className="kicker">{t("selectedWork")}</p>
          <h2>{t("workHeadline")}</h2>
          <Link className="arrow-link" href="/work">
            {t("exploreWork")} <span>↗</span>
          </Link>
        </div>
        <div className="project-mosaic">
          {workProjects.slice(0, 4).map((project, index) => (
            <article
              className={`project-mosaic__item project-mosaic__item--${index + 1}`}
              key={project.key}
            >
              <div className="project-mosaic__image">
                <Image
                  src={assets.work[project.imageIndex].src}
                  alt={assets.work[project.imageIndex].alt}
                  fill
                  sizes="(max-width: 760px) 100vw, 50vw"
                />
                <span>{t("conceptProject")}</span>
              </div>
              <div className="project-mosaic__caption">
                <span>0{index + 1}</span>
                <h3>
                  {project.key === "projectOne"
                    ? "ASTER HOTELS"
                    : project.key === "projectTwo"
                      ? "SOLA MARKET"
                      : project.key === "projectThree"
                        ? "NORTHLINE"
                        : "MAISON RUE"}
                </h3>
                <a href={`/work/${project.slug}`}>
                  {t("viewProject")} ↗
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="problem-section">
        <div className="problem-section__heading">
          <p className="kicker">{t("problemsEyebrow")}</p>
          <h2>{t("problemsHeadline")}</h2>
          <p>{t("problemsDescription")}</p>
        </div>
        <div className="problem-grid">
          {[1, 2, 3, 4, 5, 6].map((item) => (
            <article key={item}>
              <span>0{item}</span>
              <p>{t(`problem${item}`)}</p>
            </article>
          ))}
        </div>
        <div className="problem-section__solution">
          <p>{t("problemSolution")}</p>
          <Link className="button button--lime" href="/services">
            {t("exploreServices")} <span>↗</span>
          </Link>
          <Link className="button button--ghost" href="/contact">
            {t("consultationCta")} <span>→</span>
          </Link>
        </div>
      </section>

      <section className="manifesto">
        <p className="kicker">{t("servicesEyebrow")}</p>
        <h2>{t("servicesHeadline")}</h2>
        <p>{t("servicesDescription")}</p>
        <div className="manifesto__mark">L</div>
      </section>

      <section className="why-section">
        <div className="why-section__heading">
          <p className="kicker">{t("whyEyebrow")}</p>
          <h2>{t("whyHeadline")}</h2>
        </div>
        <div className="why-grid">
          {[1, 2, 3, 4, 5, 6, 7].map((item) => (
            <article key={item}>
              <span>0{item}</span>
              <p>{t(`why${item}`)}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="service-showcase">
        {services.map((service, index) => (
          <article className={`service-showcase__card service-showcase__card--${index + 1}`} key={service.key}>
            <div className="service-showcase__number">0{index + 1}</div>
            <div className="service-showcase__visual">
              <Image
                src={assets.work[index % assets.work.length].src}
                alt={assets.work[index % assets.work.length].alt}
                fill
                sizes="(max-width: 760px) 100vw, 55vw"
              />
              <span>{serviceText(service.key)}</span>
            </div>
            <div className="service-showcase__copy">
              <h3>{serviceText(service.key)}</h3>
              <p>{serviceText(`${service.key}Description`)}</p>
              <CurrencyPrice
                baseUsd={service.baseUsd}
                interval={service.interval === "month" ? "month" : undefined}
              />
              <a className="arrow-link" href={`/services/${service.slug}`}>
                {t("exploreService")} <span>↗</span>
              </a>
            </div>
          </article>
        ))}
      </section>

      <section className="home-industries">
        <div className="home-industries__heading">
          <p className="kicker">{t("industriesEyebrow")}</p>
          <h2>{t("industriesHeadline")}</h2>
          <p>{t("industriesDescription")}</p>
        </div>
        <div className="home-industries__grid">
          {industries.map((industry, index) => (
            <article key={industry}>
              <span>0{index + 1}</span>
              <h3>{t(`industry${industry}Title`)}</h3>
              <p>{t(`industry${industry}Description`)}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="journey-section">
        <div className="journey-section__heading">
          <p className="kicker">{t("journeyEyebrow")}</p>
          <h2>{t("journeyHeadline")}</h2>
        </div>
        <div className="journey-list">
          {[1, 2, 3, 4, 5].map((item) => (
            <article key={item}>
              <span>0{item}</span>
              <h3>{t(`journey${item}Title`)}</h3>
              <p>{t(`journey${item}Description`)}</p>
            </article>
          ))}
        </div>
        <Link className="button button--lime" href="/contact">
          {t("discussCta")} <span>↗</span>
        </Link>
      </section>

      <section className="home-pricing">
        <div className="home-pricing__heading">
          <p className="kicker">{t("pricingEyebrow")}</p>
          <h2>{t("pricingHeadline")}</h2>
          <p>{t("pricingDescription")}</p>
        </div>
        <div className="home-pricing__grid">
          {services.map((service, index) => (
            <article key={service.key}>
              <span>0{index + 1}</span>
              <h3>{serviceText(service.key)}</h3>
              <CurrencyPrice
                baseUsd={service.baseUsd}
                interval={service.interval === "month" ? "month" : undefined}
              />
              <Link
                className="arrow-link"
                href={`/services/${service.slug}`}
              >
                {t("exploreService")} <span>↗</span>
              </Link>
            </article>
          ))}
        </div>
        <Link className="button button--lime" href="/pricing">
          {t("requestQuote")} <span>↗</span>
        </Link>
      </section>

      <section className="closing-pitch">
        <p className="kicker">THE LEGACY COLLECTION</p>
        <h2>{t("closingHeadline")}</h2>
        <p>{t("closingDescription")}</p>
        <div>
          <Link className="button button--lime" href="/contact">
            {t("closingCta")} <span>↗</span>
          </Link>
          <Link className="button button--ghost" href="/contact">
            {t("closingSecondary")} <span>→</span>
          </Link>
        </div>
      </section>
    </main>
  );
}

export function ServicesPage() {
  const t = useTranslations("pages");
  const serviceText = useTranslations("services");

  return (
    <main className="page-shell">
      <section className="page-hero">
        <p className="kicker">{t("servicesEyebrow")}</p>
        <h1>{t("servicesHeadline")}</h1>
        <p>{t("servicesDescription")}</p>
      </section>
      <section className="service-index">
        {services.map((service, index) => (
          <article key={service.key}>
            <div className="service-index__top">
              <span>0{index + 1}</span>
              <span>{serviceText(service.key)}</span>
            </div>
            <h2>{serviceText(service.key)}</h2>
            <p>{serviceText(`${service.key}Description`)}</p>
            <CurrencyPrice
              baseUsd={service.baseUsd}
              interval={service.interval === "month" ? "month" : undefined}
            />
            <a className="arrow-link" href={`/services/${service.slug}`}>
              {service.key === "websiteDevelopment"
                ? t("buildWebsiteCta")
                : service.key === "brandingCreative"
                  ? t("growBrandCta")
                  : t("requestQuote")} <span>↗</span>
            </a>
          </article>
        ))}
      </section>
    </main>
  );
}

export function ContactPage() {
  const t = useTranslations("contact");

  return (
    <main className="page-shell contact-page">
      <section className="page-hero page-hero--split">
        <div>
          <p className="kicker">{t("eyebrow")}</p>
          <h1>{t("title")}</h1>
        </div>
        <p>{t("description")}</p>
      </section>
      <section className="contact-layout">
        <div className="contact-layout__intro">
          <span className="contact-layout__glow" />
          <h2>{t("quoteTitle")}</h2>
          <p>{t("quoteDescription")}</p>
        </div>
        <ContactForm />
      </section>
    </main>
  );
}

export function AboutPage() {
  const t = useTranslations("pages");
  return (
    <main className="page-shell">
      <section className="page-hero page-hero--split">
        <div><p className="kicker">{t("aboutEyebrow")}</p><h1>{t("aboutHeadline")}</h1></div>
        <p>{t("aboutDescription")}</p>
      </section>
      <section className="about-stage">
        <div className="about-stage__image">
          <Image src={assets.hero.src} alt={assets.hero.alt} fill sizes="70vw" />
        </div>
        <blockquote>{t("aboutMission")}</blockquote>
      </section>
      <section className="stats-ribbon">
        <div><strong>1</strong><span>ENGLISH WEBSITE</span></div>
        <div><strong>249+</strong><span>COUNTRIES & TERRITORIES</span></div>
        <div><strong>ISO</strong><span>COUNTRY & CURRENCY DATA</span></div>
      </section>
    </main>
  );
}

export function PricingPage() {
  const t = useTranslations("pages");
  const serviceText = useTranslations("services");
  return (
    <main className="page-shell">
      <section className="page-hero page-hero--split">
        <div><p className="kicker">{t("pricingEyebrow")}</p><h1>{t("pricingHeadline")}</h1></div>
        <p>{t("pricingDescription")}</p>
      </section>
      <p className="starting-price-note">{t("startingPriceNote")}</p>
      <section className="pricing-grid">
        {services.map((service, index) => (
          <article key={service.key}>
            <span>0{index + 1}</span>
            <h2>{serviceText(service.key)}</h2>
            <div className="pricing-card__details">
              <div>
                <span>{t("included")}</span>
                <p>{serviceText(`${service.key}Deliverables`)}</p>
              </div>
              <div>
                <span>{t("designedFor")}</span>
                <p>{serviceText(`${service.key}Suitable`)}</p>
              </div>
              <div>
                <span>{t("solves")}</span>
                <p>{serviceText(`${service.key}Problem`)}</p>
              </div>
              <div>
                <span>{t("nextStep")}</span>
                <p>{serviceText(`${service.key}Start`)}</p>
              </div>
            </div>
            <CurrencyPrice
              baseUsd={service.baseUsd}
              interval={service.interval === "month" ? "month" : undefined}
            />
            <Link className="button button--lime" href="/contact">{t("requestQuote")} <span>↗</span></Link>
          </article>
        ))}
      </section>
      <QuoteEstimator groups={quoteEstimatorGroups} />
      <section className="additional-offerings">
        <div>
          <p className="kicker">ADDITIONAL OFFERINGS</p>
          <h2>FOCUSSED CREATIVE SERVICES.</h2>
        </div>
        <div className="additional-offerings__grid">
          {additionalOfferings.map((offering) => (
            <article key={offering.key}>
              <h3>{offering.name}</h3>
              <CurrencyPrice baseUsd={offering.baseUsd} />
              <Link className="arrow-link" href="/contact">
                {t("requestQuote")} <span>↗</span>
              </Link>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

export function IndustriesPage() {
  const t = useTranslations("pages");
  const industries = [
    { key: "Restaurant", service: "website-development" },
    { key: "Hotel", service: "website-development" },
    { key: "Tourism", service: "content-creation" },
    { key: "Retail", service: "branding-creative-design" },
    { key: "Fashion", service: "content-creation" },
    { key: "Entertainment", service: "social-media-management" },
    { key: "Startup", service: "digital-business-setup" },
    { key: "Professional", service: "branding-creative-design" },
  ];
  return (
    <main className="page-shell">
      <section className="page-hero page-hero--split">
        <div><p className="kicker">{t("industriesEyebrow")}</p><h1>{t("industriesHeadline")}</h1></div>
        <p>{t("industriesDescription")}</p>
      </section>
      <section className="industry-grid">
        {industries.map((industry, index) => (
          <article key={industry.key}>
            <Image src={assets.work[index % assets.work.length].src} alt={assets.work[index % assets.work.length].alt} fill sizes="(max-width: 760px) 100vw, 33vw" />
            <span>0{index + 1}</span>
            <h2>{t(`industry${industry.key}Title`)}</h2>
            <p>{t(`industry${industry.key}Description`)}</p>
            <a className="arrow-link" href={`/services/${industry.service}`}>{t("exploreService")} <span>↗</span></a>
          </article>
        ))}
      </section>
    </main>
  );
}

export function ProcessPage() {
  const t = useTranslations("pages");
  const steps = [
    "1", "2", "3", "4", "5",
  ];
  return (
    <main className="page-shell">
      <section className="page-hero page-hero--split">
        <div><p className="kicker">{t("processEyebrow")}</p><h1>{t("processHeadline")}</h1></div>
        <p>{t("processDescription")}</p>
      </section>
      <section className="process-list">
        {steps.map((item, index) => (
          <article key={item}><span>0{index + 1}</span><h2>{t(`process${item}Title`)}</h2><p>{t(`process${item}Description`)}</p></article>
        ))}
      </section>
    </main>
  );
}

export function AuditPage() {
  const t = useTranslations("pages");
  return (
    <main className="page-shell">
      <section className="page-hero page-hero--split">
        <div><p className="kicker">{t("auditEyebrow")}</p><h1>{t("auditHeadline")}</h1></div>
        <p>{t("auditDescription")}</p>
      </section>
      <section className="audit-layout">
        <div className="audit-layout__panel"><span>01</span><h2>{t("auditBrandTitle")}</h2><p>{t("auditBrandDescription")}</p></div>
        <div className="audit-layout__panel"><span>02</span><h2>{t("auditWebsiteTitle")}</h2><p>{t("auditWebsiteDescription")}</p></div>
        <div className="audit-layout__panel"><span>03</span><h2>{t("auditOpportunityTitle")}</h2><p>{t("auditOpportunityDescription")}</p></div>
        <div className="audit-layout__form">
          <p className="kicker">REQUEST A MANUAL REVIEW</p>
          <h2>Tell us about your digital presence.</h2>
          <AuditForm />
        </div>
      </section>
    </main>
  );
}

export function BlogPage() {
  const t = useTranslations("pages");
  const posts = ["1", "2", "3"];
  return (
    <main className="page-shell">
      <section className="page-hero page-hero--split">
        <div><p className="kicker">{t("blogEyebrow")}</p><h1>{t("blogHeadline")}</h1></div>
        <p>{t("blogDescription")}</p>
      </section>
      <section className="article-grid">
        {posts.map((item, index) => (
          <article key={item}>
            <div><Image src={assets.work[index + 2].src} alt={assets.work[index + 2].alt} fill sizes="(max-width: 760px) 100vw, 33vw" /></div>
            <span>FIELD NOTE 0{index + 1}</span><h2>{t(`blog${item}Title`)}</h2><p>{t(`blog${item}Description`)}</p><b>{t("readArticle")} →</b>
          </article>
        ))}
      </section>
    </main>
  );
}

export function LegalPage({ type }: { type: "privacy" | "terms" }) {
  const t = useTranslations("pages");
  const isPrivacy = type === "privacy";
  return (
    <main className="page-shell legal-page">
      <section className="page-hero">
        <p className="kicker">{isPrivacy ? t("privacyEyebrow") : t("termsEyebrow")}</p>
        <h1>{isPrivacy ? t("privacyHeadline") : t("termsHeadline")}</h1>
        <p>{isPrivacy ? t("privacyDescription") : t("termsDescription")}</p>
      </section>
      <section className="legal-copy">
        <h2>01 / INFORMATION</h2>
        <p>This website collects information submitted through its enquiry form only for the purpose of responding to a request. It does not activate payment processing or sell personal information.</p>
        <h2>02 / STORAGE</h2>
        <p>Language, country and currency preferences are stored locally in your browser. You can remove them by clearing site data.</p>
        <h2>03 / THIRD-PARTY SERVICES</h2>
        <p>Live exchange-rate data is requested from a configured provider. Photography is delivered by Unsplash. An approved contact endpoint may receive enquiry details when configured.</p>
      </section>
    </main>
  );
}

export function ServiceDetailPage({ slug }: { slug: string }) {
  const t = useTranslations("pages");
  const serviceText = useTranslations("services");
  const service = services.find((item) => item.slug === slug) ?? services[0];
  const detail = serviceDetails[service.key];
  const related = services.filter((item) =>
    detail.related.some((key) => key === item.key),
  );
  return (
    <main className="page-shell service-detail">
      <section className="page-hero page-hero--split">
        <div><p className="kicker">SERVICE / 0{services.indexOf(service) + 1}</p><h1>{serviceText(service.key)}</h1></div>
        <p>{t("serviceDetailDescription")}</p>
      </section>
      <section className="service-detail__stage">
        <div><Image src={assets.work[services.indexOf(service) % assets.work.length].src} alt={assets.work[services.indexOf(service) % assets.work.length].alt} fill sizes="70vw" /></div>
        <aside><span>{t("serviceIncludes")}</span><h2>STRATEGY / CREATIVE / DELIVERY</h2><p>{serviceText(`${service.key}Description`)}</p><CurrencyPrice baseUsd={service.baseUsd} interval={service.interval === "month" ? "month" : undefined} /></aside>
      </section>
      <section className="service-detail__sales">
        <article>
          <p className="kicker">{t("serviceProblem")}</p>
          <h2>{serviceText(`${service.key}Problem`)}</h2>
        </article>
        <article>
          <p className="kicker">{t("serviceDeliverables")}</p>
          <h2>{serviceText(`${service.key}Deliverables`)}</h2>
        </article>
        <article>
          <p className="kicker">{t("serviceBenefit")}</p>
          <h2>{serviceText(`${service.key}Benefit`)}</h2>
        </article>
        <article>
          <p className="kicker">{t("serviceExpect")}</p>
          <h2>{serviceText(`${service.key}Expect`)}</h2>
        </article>
        <article>
          <p className="kicker">{t("serviceSuitable")}</p>
          <h2>{serviceText(`${service.key}Suitable`)}</h2>
        </article>
        <article>
          <p className="kicker">{t("serviceStart")}</p>
          <h2>{serviceText(`${service.key}Start`)}</h2>
        </article>
      </section>
      <section className="service-detail__offerings">
        <div>
          <p className="kicker">{detail.offeringLabel}</p>
          <h2>{serviceText(service.key)}</h2>
        </div>
        <div>
          <p>{detail.solution}</p>
          <ul>
            {detail.offerings.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>
      <section className="related-services">
        <p className="kicker">RELATED SERVICES</p>
        <h2>ONE CREATIVE PARTNER. MULTIPLE POSSIBILITIES.</h2>
        <div>
          {related.map((item) => (
            <Link className="arrow-link" href={`/services/${item.slug}`} key={item.key}>
              {serviceText(item.key)} <span>↗</span>
            </Link>
          ))}
        </div>
      </section>
      <section className="service-detail__outcome">
        <p className="kicker">{t("serviceOutcome")}</p><h2>{t("serviceOutcomeHeadline")}</h2>
        <div>
          <p>{t("serviceStartingPrice")}</p>
          <CurrencyPrice
            baseUsd={service.baseUsd}
            interval={service.interval === "month" ? "month" : undefined}
          />
          <Link className="button button--lime" href="/contact">{t("requestQuote")} <span>↗</span></Link>
        </div>
      </section>
    </main>
  );
}

export function ProjectDetailPage({ slug }: { slug: string }) {
  const t = useTranslations("pages");
  const workText = useTranslations("work");
  const project = workProjects.find((item) => item.slug === slug) ?? workProjects[0];
  const asset = assets.work[project.imageIndex];
  return (
    <main className="page-shell project-detail">
      <section className="project-detail__hero">
        <div>
          <p className="kicker">{t("conceptProject")}</p>
          <h1>{workText(project.key)}</h1>
          <p>{workText(`${project.key}Description`)}</p>
        </div>
        <div><Image src={asset.src} alt={asset.alt} fill sizes="80vw" /></div>
      </section>
      <section className="project-detail__copy">
        <div><p className="kicker">{t("projectOverview")}</p><h2>{t("projectChallenge")}</h2><p>{t("conceptNotice")}</p></div>
        <div><p className="kicker">{t("projectSolution")}</p><h2>{t("projectApproachHeadline")}</h2><p>{t("projectDeliverables")}: WEBSITE / BRAND / CAMPAIGN / SOCIAL / VIDEO</p></div>
      </section>
      <section className="project-detail__gallery">
        <div><Image src={asset.src} alt={asset.alt} fill sizes="55vw" /></div>
        <div><Image src={assets.work[(project.imageIndex + 1) % assets.work.length].src} alt={assets.work[(project.imageIndex + 1) % assets.work.length].alt} fill sizes="35vw" /></div>
      </section>
    </main>
  );
}
