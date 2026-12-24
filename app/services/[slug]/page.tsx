import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import Icon from "@/components/Icon";
import FaqList from "@/components/FaqList";
import CtaBand from "@/components/CtaBand";
import JsonLd from "@/components/JsonLd";
import { faqSchema, pageMetadata, serviceSchema } from "@/lib/seo";
import { SERVICES, getService } from "@/lib/services";
import { getPack } from "@/lib/packs";
import { DEFAULT_WA_MESSAGE, SITE, whatsappHref } from "@/lib/site";

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return { title: { absolute: "Service not found | Avon Food Lab" } };
  return pageMetadata({
    title: service.seoTitle,
    description: service.seoDescription,
    path: `/services/${service.slug}/`,
  });
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const related = SERVICES.filter((s) => s.slug !== service.slug).slice(0, 5);
  const pack = service.pack ? getPack(service.pack.slug) : undefined;

  return (
    <>
      <JsonLd data={[serviceSchema(service), faqSchema(service.faqs)]} />

      <PageHero
        eyebrow={service.eyebrow}
        title={service.h1}
        lead={service.intro}
        crumbs={[
          { name: "Services", href: "/services/" },
          { name: service.name },
        ]}
      >
        <div className="page-hero__actions">
          <Link
            href={`/quote/?service=${service.slug}`}
            className="btn btn--primary btn--lg"
            data-cta={`service_quote_${service.slug}`}
          >
            Get a Quote in 2 Hours <Icon name="arrow" width={17} height={17} />
          </Link>
          <a
            href={whatsappHref(DEFAULT_WA_MESSAGE)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--outline"
            data-cta={`service_whatsapp_${service.slug}`}
          >
            <Icon name="whatsapp" width={17} height={17} /> WhatsApp us
          </a>
        </div>
      </PageHero>

      <section className="section">
        <div className="container with-aside">
          <div className="content-col">
            <section className="content-block" aria-labelledby="what-we-test">
              <p className="eyebrow">Scope</p>
              <h2 id="what-we-test" className="sec-title display">
                What we test
              </h2>
              <p className="lead">
                A typical starting list. The exact parameters for your product
                are confirmed in your written quote.
              </p>
              <div className="test-groups">
                {service.tests.map((group) => (
                  <div className="test-group" key={group.group}>
                    <h3>{group.group}</h3>
                    <ul className="dot-list">
                      {group.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            <section className="content-block" aria-labelledby="who-its-for">
              <p className="eyebrow">Fit</p>
              <h2 id="who-its-for" className="sec-title display">
                Who it’s for
              </h2>
              <ul className="chip-list chip-list--left">
                {service.who.map((w) => (
                  <li key={w}>{w}</li>
                ))}
              </ul>
            </section>

            <section className="content-block" aria-labelledby="what-you-receive">
              <p className="eyebrow">Deliverables</p>
              <h2 id="what-you-receive" className="sec-title display">
                What you receive
              </h2>
              <ul className="check-list check-list--large">
                {service.receive.map((r) => (
                  <li key={r}>
                    <Icon name="check" width={18} height={18} />
                    <span>{r}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="content-block" aria-labelledby="turnaround">
              <p className="eyebrow">Sampling &amp; turnaround</p>
              <h2 id="turnaround" className="sec-title display">
                Turnaround &amp; sample submission
              </h2>
              <div className="callout">
                <Icon name="clock" width={22} height={22} />
                <p>{service.sample}</p>
              </div>
              <ol className="mini-steps">
                <li>
                  <strong>Share your requirement.</strong> Use the quote form,
                  call or WhatsApp with your product details.
                </li>
                <li>
                  <strong>Review your quote.</strong> We confirm the parameter
                  list, sample quantity, turnaround and price in writing.
                </li>
                <li>
                  <strong>Send the sample.</strong> Drop off at the lab, or
                  arrange pickup in Delhi NCR where available. Label each
                  container clearly with product, batch and date.
                </li>
                <li>
                  <strong>Receive your report.</strong> We email your report and
                  answer any questions about the results.
                </li>
              </ol>
              <p className="content-note">
                New to sample submission? Read our guide on{" "}
                <Link href="/resources/how-to-submit-samples-to-a-nabl-lab/" className="inline-link">
                  how to submit samples to a NABL-accredited lab
                </Link>{" "}
                or use the{" "}
                <Link href="/resources/sample-submission-checklist/" className="inline-link">
                  sample submission checklist
                </Link>
                .
              </p>
            </section>

            <section className="content-block" aria-labelledby="service-faq">
              <p className="eyebrow">FAQ</p>
              <h2 id="service-faq" className="sec-title display">
                Questions, answered
              </h2>
              <FaqList faqs={service.faqs} defaultOpen />
            </section>
          </div>

          <aside className="aside" aria-label="Request a quote">
            <div className="aside-card aside-card--cta">
              <p className="eyebrow eyebrow--plain">Next step</p>
              <h3 className="aside-card__title">Request a quote for {service.cardTitle.toLowerCase()}</h3>
              <p className="aside-card__text">
                Share your product and test requirements. Our team replies
                within 2 business hours (Mon–Sat, 9 AM–7 PM).
              </p>
              <Link
                href={`/quote/?service=${service.slug}`}
                className="btn btn--primary btn--block"
                data-cta={`aside_quote_${service.slug}`}
              >
                Get a Quote <Icon name="arrow" width={16} height={16} />
              </Link>
              <div className="aside-card__contact">
                <a href={SITE.phoneHref}>
                  <Icon name="phone" width={16} height={16} /> {SITE.phone}
                </a>
                <a href={`mailto:${SITE.emails.general}`}>
                  <Icon name="mail" width={16} height={16} /> {SITE.emails.general}
                </a>
              </div>
            </div>

            {pack && (
              <div className="aside-card aside-card--pack">
                <p className="eyebrow eyebrow--plain">Pack for this category</p>
                <h3 className="aside-card__title">{pack.name}</h3>
                <p className="aside-card__text">{pack.summary}</p>
                <Link href={`/quote/?pack=${pack.slug}`} className="text-link">
                  Request pack pricing <Icon name="arrow" width={15} height={15} />
                </Link>
              </div>
            )}

            <div className="aside-card aside-card--soft">
              <p className="aside-card__kicker">Other services</p>
              <ul className="aside-links">
                {related.map((r) => (
                  <li key={r.slug}>
                    <Link href={`/services/${r.slug}/`}>
                      {r.name} <Icon name="arrow" width={14} height={14} />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <CtaBand
        title={`Need ${service.name.toLowerCase()}?`}
        text="Tell us what you need tested — we’ll confirm the scope, sample requirements, turnaround and price in writing."
      />
    </>
  );
}
