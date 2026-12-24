import Link from "next/link";
import PageHero from "@/components/PageHero";
import Icon from "@/components/Icon";
import CtaBand from "@/components/CtaBand";
import { pageMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";
import { SERVICES } from "@/lib/services";

export const metadata = pageMetadata({
  title: "Accreditations & Scope of Testing | Avon Food Lab",
  description:
    "View Avon Food Lab’s NABL accreditation (ISO/IEC 17025:2017), scope of testing, certifications and verification links.",
  path: "/accreditations/",
  keywords: [
    "NABL accreditation certificate",
    "ISO 17025 testing lab Delhi",
    "NABL accredited lab scope",
    "Avon Food Lab accreditation",
  ],
});

const CERT_MAIL = `mailto:${SITE.emails.general}?subject=${encodeURIComponent(
  "Request: NABL certificate and scope copy",
)}&body=${encodeURIComponent(
  "Hello Avon Food Lab,\n\nPlease share the current NABL certificate and scope annexure copy (Certificate No. TC-11151) for our records.\n\nCompany:\nContact:\nPurpose:\n",
)}`;

const QUALITY = [
  {
    icon: "cap" as const,
    title: "Qualified analysts and reviewers",
    text: "Our team includes chemists, microbiologists and analysts who test and review every report before it leaves the lab.",
  },
  {
    icon: "file" as const,
    title: "Documented methods and records",
    text: "Sample handling, testing methods and report review follow documented procedures that keep every result traceable.",
  },
  {
    icon: "shield" as const,
    title: "Confidential handling",
    text: "Client samples, product details and results are treated as confidential and shared only with contacts you nominate.",
  },
  {
    icon: "sparkle" as const,
    title: "Continual improvement",
    text: "We review our quality management system and testing practices regularly so our service keeps pace with your needs.",
  },
];

const RECOGNITIONS = [
  { name: "FSSAI", full: "Food Safety and Standards Authority of India" },
  { name: "EIC", full: "Export Inspection Council" },
  { name: "APEDA", full: "Agricultural and Processed Food Products Export Development Authority" },
  { name: "AGMARK", full: "Agricultural Produce (Grading and Marking)" },
  { name: "BIS", full: "Bureau of Indian Standards" },
  { name: "AYUSH", full: "Ministry of AYUSH" },
];

const SCOPE_MAIL = `mailto:${SITE.emails.general}?subject=${encodeURIComponent(
  "Scope clarification request",
)}&body=${encodeURIComponent(
  "Hello Avon Food Lab,\n\nI would like to confirm whether the following tests fall within your current NABL scope:\n\nProduct / category:\nParameters or standards:\n\nCompany:\nContact:\n",
)}`;

export default function AccreditationsPage() {
  return (
    <>
      <PageHero
        eyebrow="Accreditations & scope"
        title={
          <>
            Accreditations &amp; <em>scope of testing.</em>
          </>
        }
        lead="Compliance decisions rely on trustworthy results. This page brings together our accreditations, scope of testing and the documents you can verify for your records."
        crumbs={[{ name: "Accreditations" }]}
      />

      <section className="section">
        <div className="container split split--cert">
          <div className="split__head">
            <p className="eyebrow">Primary accreditation</p>
            <h2 className="sec-title display">
              NABL accreditation to ISO/IEC 17025:2017.
            </h2>
            <p className="lead">
              Avon Food Lab holds accreditation from the National Accreditation
              Board for Testing and Calibration Laboratories (NABL) in
              accordance with ISO/IEC 17025:2017.
            </p>
            <p>
              Our certificate and scope annexure define exactly which tests and
              parameters are covered. If a test you need falls outside that
              scope, we will tell you before you engage us — never after.
            </p>
            <div className="split__actions">
              <a href={CERT_MAIL} className="btn btn--primary" data-cta="accred_request_cert">
                <Icon name="mail" width={16} height={16} /> Request certificate copy
              </a>
              <a
                href={SITE.nabl.portalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--outline"
                data-cta="accred_nabl_portal"
              >
                Visit NABL portal <Icon name="external" width={15} height={15} />
              </a>
            </div>
          </div>

          <div className="cert-card">
            <div className="cert-card__top">
              <span className="cert-card__seal">
                <Icon name="shield" width={26} height={26} />
              </span>
              <span className="cert-card__kicker">Certificate of accreditation</span>
            </div>
            <p className="cert-card__org display">NABL</p>
            <p className="cert-card__sub">
              National Accreditation Board for Testing and Calibration
              Laboratories
            </p>
            <dl className="cert-card__rows">
              <div>
                <dt>Laboratory</dt>
                <dd>{SITE.legalName}</dd>
              </div>
              <div>
                <dt>Standard</dt>
                <dd>{SITE.nabl.certification}</dd>
              </div>
              <div>
                <dt>Certificate no.</dt>
                <dd>{SITE.nabl.certificateNumber}</dd>
              </div>
              <div>
                <dt>Scope</dt>
                <dd>As listed in the current scope annexure</dd>
              </div>
            </dl>
            <p className="cert-card__foot">
              <span className="dot dot--acid" aria-hidden="true" />
              Details follow the current certificate and scope annexure.
            </p>
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <div className="sec-head">
            <div>
              <p className="eyebrow">Scope at a glance</p>
              <h2 className="sec-title display">
                What our scope covers — by category.
              </h2>
              <p className="lead">
                A summary of the testing categories we serve. The certificate
                and scope annexure remain the authoritative list of accredited
                tests.
              </p>
            </div>
          </div>

          <div className="table-wrap">
            <table className="scope-table">
              <thead>
                <tr>
                  <th scope="col">Category</th>
                  <th scope="col">Typical coverage</th>
                  <th scope="col">Explore</th>
                </tr>
              </thead>
              <tbody>
                {SERVICES.filter((s) => s.slug !== "training-support").map((s) => (
                  <tr key={s.slug}>
                    <th scope="row">{s.name}</th>
                    <td>{s.tests.map((t) => t.group).join(" · ")}</td>
                    <td>
                      <Link href={`/services/${s.slug}/`} className="text-link">
                        View tests <Icon name="arrow" width={14} height={14} />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="scope-help">
            <div>
              <h3>Not sure a test is in our scope?</h3>
              <p>
                Send us the product and the parameter or standard your buyer or
                regulator has asked for. We will confirm whether it falls within
                our current scope before you commit.
              </p>
            </div>
            <a href={SCOPE_MAIL} className="btn btn--lime" data-cta="accred_scope_check">
              Ask about your test <Icon name="arrow" width={16} height={16} />
            </a>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="split">
            <div className="split__head">
              <p className="eyebrow">Recognitions &amp; approvals</p>
              <h2 className="sec-title display">
                Other recognitions and approvals.
              </h2>
              <p className="lead">
                Beyond NABL, our testing supports clients working with the
                following authorities and frameworks. Status can change — ask
                for the current proof copy for your file.
              </p>
              <a href={CERT_MAIL} className="text-link">
                Request current proof copies <Icon name="arrow" width={15} height={15} />
              </a>
            </div>
            <ul className="recog-grid">
              {RECOGNITIONS.map((r) => (
                <li key={r.name} className="recog-card">
                  <span className="recog-card__name display">{r.name}</span>
                  <span className="recog-card__full">{r.full}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <div className="sec-head">
            <div>
              <p className="eyebrow">Our quality approach</p>
              <h2 className="sec-title display">
                How we keep results dependable.
              </h2>
            </div>
          </div>
          <div className="retainer-grid">
            {QUALITY.map((q) => (
              <div className="retainer-item" key={q.title}>
                <span className="retainer-item__icon">
                  <Icon name={q.icon} width={20} height={20} />
                </span>
                <h3>{q.title}</h3>
                <p>{q.text}</p>
              </div>
            ))}
          </div>

          <blockquote className="disclaimer-box">
            <p className="eyebrow eyebrow--plain">Important</p>
            <p>
              Scope of accreditation is limited to the tests and parameters
              listed in the current certificate and scope annexure. Certificate
              numbers, validity and approvals are as per official records and
              are updated on this page when they change. A test report reflects
              the results of the sample submitted and tested; it is not a
              licence, approval or legal certification.
            </p>
          </blockquote>
        </div>
      </section>

      <CtaBand
        title="Need a certificate copy or scope clarification?"
        text="Tell us what your buyer, auditor or regulator has asked for and we’ll help with the right documents."
      />
    </>
  );
}
