import Link from "next/link";
import PageHero from "@/components/PageHero";
import Icon from "@/components/Icon";
import CtaBand from "@/components/CtaBand";
import { pageMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata = pageMetadata({
  title: "About Avon Food Lab | NABL-Accredited Lab in Delhi",
  description:
    "Learn about Avon Food Lab — founded 2011, based in Lawrence Road Industrial Area, New Delhi. Our team, capabilities and quality approach.",
  path: "/about/",
  keywords: ["about Avon Food Lab", "NABL accredited lab Delhi", "food testing laboratory New Delhi"],
});

const FACTS = [
  { k: "Legal name", v: SITE.legalName },
  { k: "Incorporated", v: `${SITE.incorporated} · ${SITE.roc}` },
  { k: "Registered office", v: SITE.address.full },
  { k: "CIN", v: SITE.cin },
  { k: "GSTIN", v: SITE.gstin },
  { k: "Status", v: "Active" },
];

const CAPABILITIES = [
  {
    icon: "flask" as const,
    title: "Chemistry & instrumentation",
    text: "Routine and specialised chemical analysis — composition, additives, residues and contaminants — with instrument-backed methods.",
  },
  {
    icon: "shield" as const,
    title: "Microbiology",
    text: "Indicator organisms and pathogen testing for food, water, dairy, nutraceutical and cosmetic products.",
  },
  {
    icon: "calendar" as const,
    title: "Shelf-life & stability",
    text: "Real-time and accelerated shelf-life studies designed around your product, packaging and label claim.",
  },
  {
    icon: "cap" as const,
    title: "Technical support & training",
    text: "Practical guidance for quality teams on sampling, parameters, report interpretation and documentation.",
  },
];

const DIRECTORS = [
  { name: "Sushil Kumar Saxena", role: "Managing Director" },
  { name: "Sunil Kumar Kochar", role: "Director" },
  { name: "Anil Kumar", role: "Director" },
  { name: "Parveen Kumar", role: "Director" },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title={
          <>
            About <em>Avon Food Lab.</em>
          </>
        }
        lead="Avon Food Lab Private Limited has been serving businesses since 2011 from Lawrence Road Industrial Area, New Delhi. We provide analytical testing for food, water, nutraceuticals, AYUSH, herbal, dairy and cosmetic products — with a focus on accurate results and practical, compliance-ready reporting."
        crumbs={[{ name: "About" }]}
      />

      <section className="section">
        <div className="container split">
          <div className="split__head">
            <p className="eyebrow">Our story</p>
            <h2 className="sec-title display">
              A Delhi lab built for one job: testing you can trust.
            </h2>
            <p className="lead">
              Started in 2011, Avon Food Lab was built to give businesses a
              dependable Delhi-based laboratory for quality and compliance
              testing.
            </p>
            <p>
              Over the years, we have expanded our capabilities across chemical
              analysis, microbiology, contaminant testing, shelf-life studies
              and technical support — serving manufacturers, brands, exporters
              and consultants across India.
            </p>
            <p>
              We test products across six core categories and support teams
              with technical guidance, training and documentation. Our reports
              are designed to be clear enough for your quality team and
              complete enough for your buyers and auditors.
            </p>
          </div>

          <div className="fact-card">
            <p className="fact-card__kicker">Governance &amp; legal details</p>
            <dl className="fact-card__rows">
              {FACTS.map((f) => (
                <div key={f.k}>
                  <dt>{f.k}</dt>
                  <dd>{f.v}</dd>
                </div>
              ))}
            </dl>
            <p className="fact-card__note">
              Corporate details as per public company records. For current
              records, you can also verify on the MCA portal.
            </p>
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <div className="sec-head">
            <div>
              <p className="eyebrow">Capabilities</p>
              <h2 className="sec-title display">
                What our laboratory is equipped to do.
              </h2>
              <p className="lead">
                Our Delhi laboratory is equipped for routine and specialised
                testing. Ask us for the specific method or instrument relevant
                to your test when you request a quote.
              </p>
            </div>
          </div>
          <div className="retainer-grid retainer-grid--four">
            {CAPABILITIES.map((c) => (
              <div className="retainer-item" key={c.title}>
                <span className="retainer-item__icon">
                  <Icon name={c.icon} width={20} height={20} />
                </span>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container split split--reverse">
          <div className="split__head">
            <p className="eyebrow">Our team &amp; leadership</p>
            <h2 className="sec-title display">
              People who review every report.
            </h2>
            <p className="lead">
              Our team includes analysts, chemists and microbiologists who
              review every report before it leaves the lab.
            </p>
            <ul className="director-list">
              {DIRECTORS.map((d) => (
                <li key={d.name}>
                  <span className="director-list__avatar" aria-hidden="true">
                    {d.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </span>
                  <span>
                    <strong>{d.name}</strong>
                    <em>{d.role}</em>
                  </span>
                </li>
              ))}
            </ul>
            <p className="content-note">
              Leadership details as per public company records.
            </p>
          </div>

          <div className="quote-card">
            <p className="eyebrow eyebrow--plain">Our quality policy</p>
            <p className="quote-card__text display">
              “We are committed to accurate, impartial and timely testing;
              confidential handling of client samples and data; and continual
              improvement of our quality management system.”
            </p>
            <p className="quote-card__by">Avon Food Lab Private Limited</p>
            <Link href="/accreditations/" className="text-link text-link--light">
              See our accreditations &amp; scope <Icon name="arrow" width={15} height={15} />
            </Link>
          </div>
        </div>
      </section>

      <CtaBand
        title="Have a question about our capabilities?"
        text="Tell us what you need tested — or ask for a specific method, instrument or scope confirmation."
      />
    </>
  );
}
