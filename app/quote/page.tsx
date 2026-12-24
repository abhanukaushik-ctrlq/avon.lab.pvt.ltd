import Link from "next/link";
import PageHero from "@/components/PageHero";
import Icon from "@/components/Icon";
import QuoteForm from "@/components/QuoteForm";
import { pageMetadata } from "@/lib/seo";
import { DEFAULT_WA_MESSAGE, SITE, whatsappHref } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Get a Testing Quote | Avon Food Lab Delhi",
  description:
    "Tell us what you need tested. Share product, tests and urgency — we reply within 2 business hours (Mon–Sat, 9 AM–7 PM).",
  path: "/quote/",
  keywords: ["food testing quote Delhi", "testing lab quote", "get testing quote"],
});

const NEXT_STEPS = [
  {
    n: "01",
    title: "We read your requirements",
    text: "Our technical team reviews your product and test details — not just a sales inbox.",
  },
  {
    n: "02",
    title: "We confirm the right scope",
    text: "We check the parameter list that fits your category and remove anything you don’t need.",
  },
  {
    n: "03",
    title: "You get a written quote",
    text: "Parameters, sample requirements, turnaround and price — all in writing.",
  },
  {
    n: "04",
    title: "Samples & testing begin",
    text: "Drop off or arrange pickup. Testing starts and your report follows.",
  },
];

export default function QuotePage() {
  return (
    <>
      <PageHero
        eyebrow="Get a quote"
        title={
          <>
            Get a <em>testing quote.</em>
          </>
        }
        lead="Tell us what you need tested. We’ll confirm the right tests, sample requirements, turnaround and price — usually within 2 business hours (Mon–Sat, 9 AM–7 PM)."
        crumbs={[{ name: "Get a Quote" }]}
      >
        <ul className="hero__trust hero__trust--ink">
          <li>
            <Icon name="clock" width={16} height={16} /> Response within 2 business hours
          </li>
          <li>
            <Icon name="shield" width={16} height={16} /> NABL-accredited laboratory
          </li>
          <li>
            <Icon name="file" width={16} height={16} /> Written quote with TAT &amp; sample needs
          </li>
        </ul>
      </PageHero>

      <section className="section">
        <div className="container with-aside">
          <div className="content-col">
            <QuoteForm />
          </div>

          <aside className="aside" aria-label="What happens next">
            <div className="aside-card aside-card--cta">
              <p className="eyebrow eyebrow--plain">What happens next</p>
              <h2 className="aside-card__title">After you submit</h2>
              <ol className="aside-steps">
                {NEXT_STEPS.map((s) => (
                  <li key={s.n}>
                    <span className="aside-steps__num">{s.n}</span>
                    <div>
                      <strong>{s.title}</strong>
                      <p>{s.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="aside-card aside-card--soft">
              <h3 className="aside-card__title">Urgent requirement?</h3>
              <p className="aside-card__text">
                Call us directly and tell us your deadline. We will confirm what
                is operationally possible for your tests.
              </p>
              <div className="aside-card__contact">
                <a href={SITE.phoneHref} data-cta="quote_aside_call">
                  <Icon name="phone" width={16} height={16} /> {SITE.phone}
                </a>
                <a
                  href={whatsappHref(DEFAULT_WA_MESSAGE)}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cta="quote_aside_whatsapp"
                >
                  <Icon name="whatsapp" width={16} height={16} /> WhatsApp us
                </a>
                <a href={`mailto:${SITE.emails.business}`}>
                  <Icon name="mail" width={16} height={16} /> {SITE.emails.business}
                </a>
              </div>
            </div>

            <div className="aside-card aside-card--soft">
              <p className="aside-card__text">
                Looking for recurring testing?{" "}
                <Link href="/compliance-packs/" className="inline-link">
                  Compare Compliance Packs
                </Link>{" "}
                and request pack pricing from the same form.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
