import Link from "next/link";
import PageHero from "@/components/PageHero";
import Icon from "@/components/Icon";
import PrintButton from "@/components/PrintButton";
import { pageMetadata } from "@/lib/seo";
import { SITE, whatsappHref } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Sample Submission Checklist | Avon Food Lab",
  description:
    "A practical checklist to pack, label and send samples to Avon Food Lab correctly — so your testing isn’t delayed.",
  path: "/resources/sample-submission-checklist/",
});

const GROUPS = [
  {
    heading: "Before you send",
    items: [
      "Confirm your quote, parameter list and sample quantity in writing.",
      "Reserve enough sample for any retest.",
      "Check whether your sample needs to be kept cold.",
    ],
  },
  {
    heading: "Label every container",
    items: [
      "Product name and variant.",
      "Batch or lot number.",
      "Sample date.",
      "Your company name and a contact number.",
      "Use a waterproof label that survives cold storage.",
    ],
  },
  {
    heading: "Pack it properly",
    items: [
      "Use clean, leak-proof, food-grade containers.",
      "Seal liquids in a separate bag.",
      "Cushion glass containers to prevent breakage.",
      "Keep temperature-sensitive samples cold with ice packs in an insulated box.",
      "Do not freeze microbiological samples unless our team has asked you to.",
    ],
  },
  {
    heading: "Send the paperwork",
    items: [
      "Include a copy of your quote or sample submission details.",
      "List the tests you have requested.",
      "If shipping by courier, share the tracking number with us.",
    ],
  },
  {
    heading: "When your sample arrives",
    items: [
      "We log the sample and confirm receipt with your contact.",
      "Keep the acknowledgement with your batch records.",
    ],
  },
];

const WA_HELP =
  "Hi Avon Food Lab, I have a question about packing or sending my sample. Product: ___ | Tests needed: ___";

export default function ChecklistPage() {
  return (
    <>
      <PageHero
        eyebrow="Sample submission checklist"
        title={
          <>
            Get your sample to the lab, <em>ready to test.</em>
          </>
        }
        lead="Most delays in testing start before the sample reaches the bench. Use this checklist to pack, label and send samples correctly — so your testing isn’t delayed."
        crumbs={[
          { name: "Resources", href: "/resources/" },
          { name: "Sample Submission Checklist" },
        ]}
      />

      <section className="section">
        <div className="container with-aside">
          <div className="content-col">
            <div className="checklist-card">
              <div className="checklist-card__head">
                <div>
                  <p className="checklist-card__kicker">Avon Food Lab · Sample Submission Checklist</p>
                  <h2 className="display">Before your sample leaves your site</h2>
                </div>
                <span className="checklist-card__seal" aria-hidden="true">
                  <Icon name="shield" width={22} height={22} />
                </span>
              </div>

              {GROUPS.map((g) => (
                <div className="checklist-group" key={g.heading}>
                  <h3>{g.heading}</h3>
                  <ul className="checklist">
                    {g.items.map((item) => (
                      <li key={item}>
                        <span className="checklist__box" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}

              <p className="checklist-card__foot">
                This checklist is general guidance. Always follow the sample
                quantity, packaging and handling instructions in your written
                quote.
              </p>
            </div>

            <p className="content-note">
              Need a quote first?{" "}
              <Link href="/quote/" className="inline-link">
                Request one here
              </Link>{" "}
              — we confirm the exact sample quantity and requirements for your
              tests in writing.
            </p>
          </div>

          <aside className="aside" aria-label="Checklist actions">
            <div className="aside-card aside-card--cta no-print">
              <p className="eyebrow eyebrow--plain">Use this checklist</p>
              <h2 className="aside-card__title">Print it or save it as a PDF.</h2>
              <p className="aside-card__text">
                Keep a copy near your dispatch desk so every sample leaves with
                the right label, packaging and paperwork.
              </p>
              <PrintButton />
              <div className="aside-card__contact">
                <a
                  href={whatsappHref(WA_HELP)}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cta="checklist_whatsapp"
                >
                  <Icon name="whatsapp" width={16} height={16} /> Ask a packing question
                </a>
                <a href={SITE.phoneHref}>
                  <Icon name="phone" width={16} height={16} /> {SITE.phone}
                </a>
              </div>
            </div>
            <div className="aside-card aside-card--soft no-print">
              <p className="aside-card__kicker">Related</p>
              <ul className="aside-links">
                <li>
                  <Link href="/resources/how-to-submit-samples-to-a-nabl-lab/">
                    How to submit samples <Icon name="arrow" width={14} height={14} />
                  </Link>
                </li>
                <li>
                  <Link href="/resources/reading-a-test-report/">
                    Reading a test report <Icon name="arrow" width={14} height={14} />
                  </Link>
                </li>
                <li>
                  <Link href="/quote/">
                    Request a quote <Icon name="arrow" width={14} height={14} />
                  </Link>
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
