import Link from "next/link";
import PageHero from "@/components/PageHero";
import Icon, { SERVICE_ICONS } from "@/components/Icon";
import CtaBand from "@/components/CtaBand";
import { pageMetadata } from "@/lib/seo";
import { SERVICES } from "@/lib/services";
import { DEFAULT_WA_MESSAGE, whatsappHref } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Testing Services | Food, Water & Nutraceuticals | Avon Food Lab",
  description:
    "Explore analytical testing services for food, water, nutraceuticals, AYUSH, dairy and cosmetics. See parameters, standards, and how to submit samples.",
  path: "/services/",
  keywords: [
    "food water testing lab Delhi",
    "analytical testing laboratory",
    "food testing services",
    "nutraceutical testing",
  ],
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title={
          <>
            Testing services for food, water &amp; <em>nutraceuticals.</em>
          </>
        }
        lead="Every product category has different tests, standards and documentation needs. Find yours below — or tell us your goal and we’ll recommend the right scope."
        crumbs={[{ name: "Services" }]}
      />

      <section className="section">
        <div className="container">
          <div className="svc-grid svc-grid--hub">
            {SERVICES.map((s, i) => (
              <Link key={s.slug} href={`/services/${s.slug}/`} className="svc-card svc-card--hub">
                <div className="svc-card__top">
                  <span className="svc-card__icon">
                    <Icon name={SERVICE_ICONS[s.slug]} width={24} height={24} />
                  </span>
                  <span className="svc-card__num">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <h2 className="svc-card__title">{s.name}</h2>
                <p className="svc-card__text">{s.intro}</p>
                <p className="svc-card__covers">
                  <span>Covers</span> {s.tests.map((t) => t.group).join(" · ")}
                </p>
                <span className="svc-card__link">
                  Explore {s.name.toLowerCase()} <Icon name="arrow" width={15} height={15} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <div className="not-sure">
            <div>
              <p className="eyebrow">Not sure which tests you need?</p>
              <h2 className="sec-title display">
                Tell us the goal. We’ll define the scope.
              </h2>
              <p className="lead">
                Share your product, destination market or regulatory
                requirement. We’ll help you define the right parameter list
                before you pay for anything extra.
              </p>
            </div>
            <div className="not-sure__actions">
              <Link href="/quote/" className="btn btn--primary btn--lg" data-cta="services_hub_quote">
                Talk to our team <Icon name="arrow" width={17} height={17} />
              </Link>
              <a
                href={whatsappHref(DEFAULT_WA_MESSAGE)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--outline"
                data-cta="services_hub_whatsapp"
              >
                <Icon name="whatsapp" width={17} height={17} /> WhatsApp us
              </a>
            </div>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
