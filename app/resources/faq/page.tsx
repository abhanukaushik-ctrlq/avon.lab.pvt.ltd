import Link from "next/link";
import PageHero from "@/components/PageHero";
import Icon from "@/components/Icon";
import FaqList from "@/components/FaqList";
import CtaBand from "@/components/CtaBand";
import JsonLd from "@/components/JsonLd";
import { faqSchema, pageMetadata } from "@/lib/seo";
import { ALL_FAQS, FAQ_GROUPS } from "@/lib/faqs";
import { DEFAULT_WA_MESSAGE, SITE, whatsappHref } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Frequently Asked Questions | Avon Food Lab",
  description:
    "Answers to common questions about sample submission, turnaround time, pricing, reports and accreditations.",
  path: "/resources/faq/",
});

const JUMP = FAQ_GROUPS.map((g, i) => ({
  id: `faq-${i + 1}`,
  group: g.group,
}));

export default function FaqPage() {
  return (
    <>
      <JsonLd data={faqSchema(ALL_FAQS)} />

      <PageHero
        eyebrow="FAQ"
        title={
          <>
            Frequently asked <em>questions.</em>
          </>
        }
        lead="Everything buyers usually ask before sending a sample — about scope, samples, pricing, turnaround, reports and confidentiality."
        crumbs={[
          { name: "Resources", href: "/resources/" },
          { name: "FAQ" },
        ]}
      >
        <nav className="jump-row" aria-label="FAQ topics">
          {JUMP.map((j) => (
            <a key={j.id} href={`#${j.id}`} className="filter-chip">
              {j.group}
            </a>
          ))}
        </nav>
      </PageHero>

      <section className="section">
        <div className="container with-aside">
          <div className="content-col">
            {FAQ_GROUPS.map((group, i) => (
              <section className="content-block" id={`faq-${i + 1}`} key={group.group}>
                <p className="eyebrow">0{i + 1}</p>
                <h2 className="sec-title display">{group.group}</h2>
                <FaqList faqs={group.items} defaultOpen={i === 0} />
              </section>
            ))}
          </div>

          <aside className="aside" aria-label="Still have a question">
            <div className="aside-card aside-card--cta">
              <p className="eyebrow eyebrow--plain">Still have a question?</p>
              <h2 className="aside-card__title">Ask us directly.</h2>
              <p className="aside-card__text">
                Tell us what you need tested and we’ll reply within 2 business
                hours (Mon–Sat, 9 AM–7 PM).
              </p>
              <Link href="/quote/" className="btn btn--primary btn--block">
                Get a Quote <Icon name="arrow" width={16} height={16} />
              </Link>
              <div className="aside-card__contact">
                <a href={SITE.phoneHref}>
                  <Icon name="phone" width={16} height={16} /> {SITE.phone}
                </a>
                <a
                  href={whatsappHref(DEFAULT_WA_MESSAGE)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Icon name="whatsapp" width={16} height={16} /> WhatsApp us
                </a>
                <a href={`mailto:${SITE.emails.general}`}>
                  <Icon name="mail" width={16} height={16} /> {SITE.emails.general}
                </a>
              </div>
            </div>
            <div className="aside-card aside-card--soft">
              <p className="aside-card__text">
                Prefer reading? Browse our{" "}
                <Link href="/resources/" className="inline-link">
                  guides &amp; checklists
                </Link>{" "}
                or download the{" "}
                <Link href="/resources/sample-submission-checklist/" className="inline-link">
                  sample submission checklist
                </Link>
                .
              </p>
            </div>
          </aside>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
