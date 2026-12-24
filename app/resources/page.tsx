import Link from "next/link";
import PageHero from "@/components/PageHero";
import Icon from "@/components/Icon";
import CtaBand from "@/components/CtaBand";
import ArticlesGrid from "@/components/ArticlesGrid";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Compliance Guides & Testing Resources | Avon Food Lab",
  description:
    "Practical guides, checklists and FAQs on food, water and nutraceutical testing and compliance.",
  path: "/resources/",
  keywords: [
    "food testing guides",
    "FSSAI testing guide",
    "shelf life study guide",
    "sample submission checklist",
  ],
});

const CHECKLIST_PREVIEW = [
  "Confirm quote, parameter list and sample quantity",
  "Label each container: product, batch, date, company",
  "Use leak-proof containers and cold packs where needed",
  "Include your submission details and test list",
  "Share the courier tracking number, if shipping",
];

export default function ResourcesPage() {
  return (
    <>
      <PageHero
        eyebrow="Resources"
        title={
          <>
            Compliance &amp; testing <em>resources.</em>
          </>
        }
        lead="Practical guides for food, water, nutraceutical and export businesses — written by our lab team."
        crumbs={[{ name: "Resources" }]}
      >
        <div className="page-hero__actions">
          <Link href="/resources/faq/" className="btn btn--primary">
            Read the FAQ <Icon name="arrow" width={16} height={16} />
          </Link>
          <Link href="#guides" className="btn btn--outline">
            Browse guides
          </Link>
        </div>
      </PageHero>

      <section className="section section--tight">
        <div className="container">
          <div className="leadmagnet">
            <div className="leadmagnet__copy">
              <p className="eyebrow eyebrow--light">Free checklist</p>
              <h2 className="sec-title display">
                Sample Submission Checklist
              </h2>
              <p className="lead">
                A one-page checklist to help you pack, label and send samples
                correctly — so your testing isn’t delayed.
              </p>
              <ul className="check-list check-list--light">
                {CHECKLIST_PREVIEW.slice(0, 4).map((item) => (
                  <li key={item}>
                    <Icon name="check" width={15} height={15} /> {item}
                  </li>
                ))}
              </ul>
              <div className="leadmagnet__actions">
                <Link
                  href="/resources/sample-submission-checklist/"
                  className="btn btn--lime btn--lg"
                  data-cta="resources_checklist"
                >
                  Open the checklist <Icon name="arrow" width={17} height={17} />
                </Link>
                <span className="leadmagnet__note">Free · Print or save as PDF</span>
              </div>
            </div>

            <div className="leadmagnet__preview" aria-hidden="true">
              <div className="preview-sheet">
                <p className="preview-sheet__label">Before you send</p>
                {CHECKLIST_PREVIEW.map((item) => (
                  <div className="preview-sheet__row" key={item}>
                    <span className="preview-sheet__box">
                      <Icon name="check" width={12} height={12} />
                    </span>
                    <span>{item}</span>
                  </div>
                ))}
                <p className="preview-sheet__label preview-sheet__label--mt">Pack &amp; label</p>
                <div className="preview-sheet__lines">
                  <span />
                  <span />
                  <span />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="guides">
        <div className="container">
          <div className="sec-head">
            <div>
              <p className="eyebrow">Guides &amp; explainers</p>
              <h2 className="sec-title display">
                Practical reading for quality teams.
              </h2>
              <p className="lead">
                Start with what you’re planning — a launch, a batch release, an
                export order or a shelf-life claim — and follow the guide.
              </p>
            </div>
          </div>

          <ArticlesGrid />

          <p className="content-note">
            These guides are general information for businesses, not regulatory
            or legal advice. Requirements vary by product and destination
            market — confirm them with your food safety professional or
            consultant.
          </p>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
