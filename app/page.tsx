import Link from "next/link";
import ReportCard from "@/components/ReportCard";
import Icon, { SERVICE_ICONS } from "@/components/Icon";
import FaqList from "@/components/FaqList";
import CtaBand from "@/components/CtaBand";
import JsonLd from "@/components/JsonLd";
import { faqSchema, pageMetadata } from "@/lib/seo";
import { SERVICES } from "@/lib/services";
import { PACKS } from "@/lib/packs";
import { SITE } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Avon Food Lab | NABL-Accredited Testing Lab in Delhi",
  description:
    "NABL-accredited lab in Delhi for food, water, nutraceutical, AYUSH & cosmetic testing. Clear reports, dependable TAT. Get a quote in 2 business hours.",
  path: "/",
  keywords: [
    "NABL accredited testing lab Delhi",
    "food testing lab in Delhi",
    "water testing lab Delhi",
    "nutraceutical testing lab India",
    "FSSAI food testing",
    "Avon Food Lab",
  ],
});

const HOME_FAQS = [
  {
    q: "What does Avon Food Lab test?",
    a: "We test food, water, nutraceuticals, AYUSH and herbal products, milk and dairy products and cosmetics across chemical, microbiological, contaminant and shelf-life parameters.",
  },
  {
    q: "Is Avon Food Lab NABL accredited?",
    a: "Yes. Avon Food Lab holds NABL accreditation to ISO/IEC 17025:2017, certificate TC-11151, for the scope of testing listed in the current certificate and scope annexure. View the certificate and scope on our Accreditations page.",
  },
  {
    q: "How do I submit samples?",
    a: "Contact us with the product and tests you need. We confirm sample quantity, packaging and submission details in writing — or arrange pickup in Delhi NCR where available.",
  },
  {
    q: "How long do reports take?",
    a: "Turnaround depends on the tests requested. Standard timelines are confirmed in your written quote, with rush options where feasible.",
  },
  {
    q: "How much does testing cost?",
    a: "Cost depends on product category, parameters and turnaround. Share your requirements and we will respond within 2 business hours (Mon–Sat, 9 AM–7 PM).",
  },
];

const STATS = [
  { value: "2011", label: "Serving businesses since", note: "Incorporated 27 May 2011" },
  { value: "8", label: "Testing services under one roof", note: "Food to water, nutra to training" },
  { value: "2 hrs", label: "Target quote response", note: "Mon–Sat, 9 AM–7 PM" },
  { value: "4.0★", label: "Google rating", note: `125 reviews · ${SITE.google.asOf}` },
];

const WHY = [
  {
    n: "01",
    title: "NABL-accredited testing",
    text: "Our testing follows ISO/IEC 17025:2017, the international standard for testing laboratories, for the scope listed in our current certificate.",
  },
  {
    n: "02",
    title: "Clear, usable reports",
    text: "Reports are structured to be easy to read, share with your team and keep on file for audits.",
  },
  {
    n: "03",
    title: "One partner across categories",
    text: "Food, water, nutraceuticals, AYUSH, dairy and cosmetics — fewer vendors, faster coordination.",
  },
  {
    n: "04",
    title: "Accessible technical support",
    text: "Questions about parameters, standards or sample submission? Our team helps you get them right first time.",
  },
];

const PROCESS = [
  {
    n: "01",
    title: "Tell us what you need",
    text: "Product, tests or your compliance goal. Use the quote form, call or WhatsApp.",
  },
  {
    n: "02",
    title: "Confirm scope & quote",
    text: "We confirm parameters, sample requirements, turnaround and price in writing.",
  },
  {
    n: "03",
    title: "Submit samples",
    text: "Drop off at the lab, or arrange pickup in Delhi NCR where available.",
  },
  {
    n: "04",
    title: "Testing & review",
    text: "Samples are tested and results reviewed by our technical team.",
  },
  {
    n: "05",
    title: "Receive your report",
    text: "Get a clear, compliance-ready report — and answers to your follow-up questions.",
  },
];

const AUDIENCES = [
  "Food & beverage manufacturers",
  "Nutraceutical & AYUSH brands",
  "Packaged water plants",
  "Exporters & importers",
  "Cosmetics & personal care brands",
  "Consultants, CAs & compliance advisors",
];

const REPORT_INCLUDES = [
  { title: "Sample & batch details", text: "Product name, batch number and sample description exactly as submitted." },
  { title: "Parameter & method", text: "What was tested and the method used, so any result can be traced and compared." },
  { title: "Result & specification", text: "The measured value next to the limit or range agreed in your quote." },
  { title: "Status & QA review", text: "Pass / fail against the agreed specification, reviewed before release." },
  { title: "A team to ask", text: "Follow-up support on what the result means for your product and next steps." },
];

const TEASER_SLUGS = [
  "batch-release-retainer",
  "export-readiness-pack",
  "water-plant-compliance-retainer",
];

export default function HomePage() {
  const packs = TEASER_SLUGS.map((slug) => PACKS.find((p) => p.slug === slug)!).filter(Boolean);

  return (
    <>
      <JsonLd data={faqSchema(HOME_FAQS)} />

      {/* ── Hero ─────────────────────────────────────────────── */}
      <section className="hero">
        <div className="container hero__grid">
          <div className="hero__copy">
            <p className="hero__eyebrow">
              <span className="dot dot--acid" aria-hidden="true" />
              NABL-accredited testing laboratory · New Delhi
            </p>
            <h1 className="hero__title display">
              Compliance-ready testing for food, water &amp;{" "}
              <em>nutraceuticals.</em>
            </h1>
            <p className="hero__lead">
              Avon Food Lab helps manufacturers, brands and exporters test
              their products with confidence — accurate results,
              compliance-ready reports, and a team that understands what
              regulators and buyers look for.
            </p>
            <div className="hero__actions">
              <Link href="/quote/" className="btn btn--lime btn--lg" data-cta="hero_quote">
                Get a Quote in 2 Hours <Icon name="arrow" width={18} height={18} />
              </Link>
              <a href={SITE.phoneHref} className="btn btn--ghost-light btn--lg" data-cta="hero_call">
                <Icon name="phone" width={17} height={17} /> {SITE.phone}
              </a>
            </div>
            <p className="hero__micro">
              Share your product and test requirements. We reply within 2
              business hours, Mon–Sat, 9 AM–7 PM.
            </p>
            <ul className="hero__trust" aria-label="Credentials at a glance">
              <li>
                <Icon name="shield" width={16} height={16} /> NABL · {SITE.nabl.certification}
              </li>
              <li>
                <Icon name="check" width={16} height={16} /> Serving businesses since 2011
              </li>
              <li>
                <Icon name="sparkle" width={16} height={16} /> 4.0★ Google · 125 reviews
              </li>
              <li>
                <Icon name="flask" width={16} height={16} /> Food · Water · Nutra · AYUSH
              </li>
            </ul>
          </div>

          <div className="hero__visual">
            <ReportCard />
          </div>
        </div>
      </section>

      {/* ── Stats ────────────────────────────────────────────── */}
      <section className="stats" aria-label="Avon Food Lab at a glance">
        <div className="container stats__grid">
          {STATS.map((s) => (
            <div className="stat" key={s.label}>
              <p className="stat__value display">{s.value}</p>
              <p className="stat__label">{s.label}</p>
              <p className="stat__note">{s.note}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Services ─────────────────────────────────────────── */}
      <section className="section" id="services">
        <div className="container">
          <div className="sec-head">
            <div>
              <p className="eyebrow">What we test</p>
              <h2 className="sec-title display">
                One lab for the tests your product needs.
              </h2>
              <p className="lead">
                Whether you’re launching a new product, releasing a batch, or
                preparing for an export order, our lab covers the core testing
                categories businesses need most.
              </p>
            </div>
            <Link href="/services/" className="sec-head__link text-link">
              All services <Icon name="arrow" width={16} height={16} />
            </Link>
          </div>

          <div className="svc-grid">
            {SERVICES.map((s, i) => (
              <Link key={s.slug} href={`/services/${s.slug}/`} className="svc-card">
                <div className="svc-card__top">
                  <span className="svc-card__icon">
                    <Icon name={SERVICE_ICONS[s.slug]} width={22} height={22} />
                  </span>
                  <span className="svc-card__num">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <h3 className="svc-card__title">{s.cardTitle}</h3>
                <p className="svc-card__text">{s.cardText}</p>
                <span className="svc-card__link">
                  Learn more <Icon name="arrow" width={15} height={15} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Why Avon ─────────────────────────────────────────── */}
      <section className="section section--alt">
        <div className="container split">
          <div className="split__head">
            <p className="eyebrow">Why Avon Food Lab</p>
            <h2 className="sec-title display">
              Accredited testing. Clear reporting. <em>Real support.</em>
            </h2>
            <p className="lead">
              Compliance decisions rely on trustworthy results. Everything we
              publish and report is built around that one idea.
            </p>
            <div className="split__actions">
              <Link href="/accreditations/" className="btn btn--primary">
                View accreditations &amp; scope <Icon name="arrow" width={16} height={16} />
              </Link>
            </div>
          </div>

          <ol className="feature-list">
            {WHY.map((f) => (
              <li className="feature" key={f.n}>
                <span className="feature__num">{f.n}</span>
                <div>
                  <h3 className="feature__title">{f.title}</h3>
                  <p className="feature__text">{f.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── Packs teaser ─────────────────────────────────────── */}
      <section className="packs-home">
        <div className="container">
          <div className="sec-head sec-head--light">
            <div>
              <p className="eyebrow eyebrow--light">Compliance Packs</p>
              <h2 className="sec-title display">
                Testing that fits how your business runs.
              </h2>
              <p className="lead">
                Fixed-scope packs and monthly retainers for teams that need
                predictable testing, clear turnaround and documentation support.
              </p>
            </div>
            <Link href="/compliance-packs/" className="sec-head__link text-link text-link--light">
              Explore Compliance Packs <Icon name="arrow" width={16} height={16} />
            </Link>
          </div>

          <div className="pack-teasers">
            {packs.map((p) => (
              <article className="pack-teaser" key={p.slug}>
                <div className="pack-teaser__top">
                  <span className="pack-teaser__tag">{p.tag}</span>
                  <Icon name="shield" width={20} height={20} />
                </div>
                <h3 className="pack-teaser__name">{p.name}</h3>
                <p className="pack-teaser__for">For {p.forWhom.toLowerCase()}</p>
                <ul className="check-list check-list--light">
                  {p.includes.slice(0, 3).map((item) => (
                    <li key={item}>
                      <Icon name="check" width={15} height={15} /> {item}
                    </li>
                  ))}
                </ul>
                <Link
                  href={`/quote/?pack=${p.slug}`}
                  className="pack-teaser__link"
                  data-cta={`home_pack_${p.slug}`}
                >
                  Request pack pricing <Icon name="arrow" width={16} height={16} />
                </Link>
              </article>
            ))}
          </div>
          <p className="packs-home__note">
            Pack scopes shown are starting outlines. Final scope, pricing and
            turnaround are agreed in your written proposal.
          </p>
        </div>
      </section>

      {/* ── Process ──────────────────────────────────────────── */}
      <section className="section" id="process">
        <div className="container">
          <div className="sec-head">
            <div>
              <p className="eyebrow">How it works</p>
              <h2 className="sec-title display">
                From enquiry to report, in five clear steps.
              </h2>
            </div>
            <Link href="/quote/" className="sec-head__link text-link">
              Start with a quote <Icon name="arrow" width={16} height={16} />
            </Link>
          </div>

          <ol className="process-grid">
            {PROCESS.map((step) => (
              <li className="process-step" key={step.n}>
                <span className="process-step__num display">{step.n}</span>
                <h3 className="process-step__title">{step.title}</h3>
                <p className="process-step__text">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── Who we work with ─────────────────────────────────── */}
      <section className="who-band" aria-label="Who we work with">
        <div className="container who-band__inner">
          <p className="who-band__title">Who we work with</p>
          <ul className="chip-list">
            {AUDIENCES.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Proof ────────────────────────────────────────────── */}
      <section className="section">
        <div className="container split split--reverse">
          <div className="split__head">
            <p className="eyebrow">Proof</p>
            <h2 className="sec-title display">
              Results you can read. A team you can ask.
            </h2>
            <p className="lead">
              Every report is built to be shared with your quality team, your
              buyer and your auditor — and we stay available to explain it.
            </p>

            <div className="review-card">
              <div className="review-card__score">
                <span className="review-card__num display">{SITE.google.rating}</span>
                <div>
                  <span className="stars" aria-hidden="true">
                    ★★★★☆
                  </span>
                  <p>
                    {SITE.google.reviews} Google reviews · as of {SITE.google.asOf}
                  </p>
                </div>
              </div>
              <a
                href={SITE.google.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-link"
              >
                See reviews on Google <Icon name="external" width={15} height={15} />
              </a>
            </div>
          </div>

          <div className="report-includes">
            <p className="report-includes__kicker">What every report includes</p>
            <ul>
              {REPORT_INCLUDES.map((item, i) => (
                <li key={item.title}>
                  <span className="report-includes__num">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <strong>{item.title}</strong>
                    <p>{item.text}</p>
                  </div>
                </li>
              ))}
            </ul>
            <p className="report-includes__note">
              The report preview on this page is illustrative. Actual
              parameters, methods and formats depend on the scope you request.
            </p>
          </div>
        </div>
      </section>

      {/* ── FAQ ──────────────────────────────────────────────── */}
      <section className="section section--alt">
        <div className="container split">
          <div className="split__head">
            <p className="eyebrow">Questions, answered</p>
            <h2 className="sec-title display">
              Before you send your sample.
            </h2>
            <p className="lead">
              Quick answers to the questions buyers ask most. For everything
              else, our full FAQ covers samples, pricing, reports, compliance
              and confidentiality.
            </p>
            <div className="split__actions">
              <Link href="/resources/faq/" className="btn btn--primary">
                Read all FAQs <Icon name="arrow" width={16} height={16} />
              </Link>
            </div>
          </div>
          <FaqList faqs={HOME_FAQS} defaultOpen />
        </div>
      </section>

      <CtaBand />
    </>
  );
}
