import Link from "next/link";
import PageHero from "@/components/PageHero";
import Icon from "@/components/Icon";
import FaqList from "@/components/FaqList";
import CtaBand from "@/components/CtaBand";
import JsonLd from "@/components/JsonLd";
import { faqSchema, pageMetadata } from "@/lib/seo";
import { PACKS, PACK_FAQ } from "@/lib/packs";
import { SITE } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Compliance Testing Packs & Retainers | Avon Food Lab",
  description:
    "Monthly testing retainers and fixed-scope packs for food, nutraceutical, water and export businesses. Transparent scope. Request pack pricing.",
  path: "/compliance-packs/",
  keywords: [
    "compliance testing packages",
    "food testing retainer",
    "nutraceutical batch release testing",
    "water testing retainer",
  ],
});

const PACK_STEPS = [
  {
    n: "01",
    title: "Pick a pack",
    text: "Choose the pack that matches your category and volume — or ask us to build one around your needs.",
  },
  {
    n: "02",
    title: "Confirm scope in writing",
    text: "We agree the exact tests, turnaround, inclusions and pricing in a written proposal before anything starts.",
  },
  {
    n: "03",
    title: "Submit samples as planned",
    text: "Monthly, per batch or per project — whatever rhythm your pack defines, with pickup where available.",
  },
  {
    n: "04",
    title: "Receive structured reports",
    text: "Reports and documentation support arrive in the same format every time, with a contact who knows your account.",
  },
];

const EVERY_RETAINER = [
  { icon: "file" as const, title: "Scope confirmed in writing", text: "Parameters, sample quantities, turnaround and pricing — agreed before work starts." },
  { icon: "phone" as const, title: "A named coordination contact", text: "One person who knows your products, your scope and your schedule." },
  { icon: "shield" as const, title: "Priority scheduling where feasible", text: "Retainer clients get first slots when rush work lands — confirmed case by case." },
  { icon: "calendar" as const, title: "A testing rhythm you can plan around", text: "Reminders and a predictable schedule so testing stops being a monthly scramble." },
  { icon: "sparkle" as const, title: "Flexible add-on tests", text: "Need a one-off parameter outside your pack? Add it at per-test rates." },
];

export default function CompliancePacksPage() {
  return (
    <>
      <JsonLd data={faqSchema(PACK_FAQ)} />

      <PageHero
        eyebrow="Compliance Packs"
        title={
          <>
            Compliance packs &amp; monthly testing <em>retainers.</em>
          </>
        }
        lead="If you’re testing regularly, buying one test at a time gets expensive and unpredictable. Our compliance packs bundle the tests you need into a clear scope with defined turnaround and documentation — so your team can plan quality, release batches and satisfy buyers with confidence."
        crumbs={[{ name: "Compliance Packs" }]}
      >
        <div className="page-hero__actions">
          <Link href="#packs" className="btn btn--primary btn--lg">
            See the packs <Icon name="arrow" width={17} height={17} />
          </Link>
          <Link href="/quote/?pack=batch-release-retainer" className="btn btn--outline" data-cta="packs_hero_quote">
            Request pack pricing
          </Link>
        </div>
        <p className="page-hero__note">
          Pack scopes below are starting outlines. Final scope, pricing and
          turnaround are agreed in your written proposal.
        </p>
      </PageHero>

      <section className="section section--tight">
        <div className="container">
          <div className="sec-head">
            <div>
              <p className="eyebrow">How packs work</p>
              <h2 className="sec-title display">
                Four steps. No surprises.
              </h2>
            </div>
          </div>
          <ol className="process-grid process-grid--four">
            {PACK_STEPS.map((step) => (
              <li className="process-step" key={step.n}>
                <span className="process-step__num display">{step.n}</span>
                <h3 className="process-step__title">{step.title}</h3>
                <p className="process-step__text">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section--alt" id="packs">
        <div className="container">
          <div className="sec-head">
            <div>
              <p className="eyebrow">The packs</p>
              <h2 className="sec-title display">
                Choose the rhythm that fits your business.
              </h2>
              <p className="lead">
                Every pack can be tailored to your product and volume. If none
                of these is an exact fit, tell us how you work and we will
                propose a scope.
              </p>
            </div>
          </div>

          <div className="pack-grid">
            {PACKS.map((p) => (
              <article
                className={`pack-card${p.featured ? " pack-card--featured" : ""}`}
                key={p.slug}
                id={p.slug}
              >
                <div className="pack-card__head">
                  <span className="pack-card__tag">{p.tag}</span>
                  {p.featured && <span className="pack-card__flag">Most requested</span>}
                </div>
                <h3 className="pack-card__name">{p.name}</h3>
                <p className="pack-card__for">{p.forWhom}</p>
                <p className="pack-card__summary">{p.summary}</p>

                <p className="pack-card__label">What’s included</p>
                <ul className="check-list">
                  {p.includes.map((item) => (
                    <li key={item}>
                      <Icon name="check" width={16} height={16} /> {item}
                    </li>
                  ))}
                </ul>

                <dl className="pack-card__meta">
                  <div>
                    <dt>Best for</dt>
                    <dd>{p.bestFor}</dd>
                  </div>
                  <div>
                    <dt>Outcome</dt>
                    <dd>{p.outcome}</dd>
                  </div>
                </dl>

                <div className="pack-card__foot">
                  <Link
                    href={`/quote/?pack=${p.slug}`}
                    className={`btn ${p.featured ? "btn--lime" : "btn--primary"}`}
                    data-cta={`pack_${p.slug}`}
                  >
                    Request pack pricing <Icon name="arrow" width={16} height={16} />
                  </Link>
                  <span className="pack-card__pricing">Pricing on request · agreed in writing</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="sec-head">
            <div>
              <p className="eyebrow">In every retainer</p>
              <h2 className="sec-title display">
                The same standard, whichever pack you choose.
              </h2>
            </div>
          </div>
          <div className="retainer-grid">
            {EVERY_RETAINER.map((item) => (
              <div className="retainer-item" key={item.title}>
                <span className="retainer-item__icon">
                  <Icon name={item.icon} width={20} height={20} />
                </span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
          <p className="content-note content-note--center">
            Questions before choosing? Call{" "}
            <a href={SITE.phoneHref} className="inline-link">
              {SITE.phone}
            </a>{" "}
            or{" "}
            <Link href="/contact/" className="inline-link">
              contact our team
            </Link>
            .
          </p>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container split">
          <div className="split__head">
            <p className="eyebrow">Pack FAQ</p>
            <h2 className="sec-title display">
              Good to know before you choose.
            </h2>
            <p className="lead">
              Still unsure which pack fits? Send us your product and monthly
              volume — we will recommend one.
            </p>
          </div>
          <FaqList faqs={PACK_FAQ} defaultOpen />
        </div>
      </section>

      <CtaBand
        title="Ready to put your testing on a schedule?"
        text="Tell us your product and volume. We’ll propose the right pack, confirm the scope in writing and reply within 2 business hours."
      />
    </>
  );
}
