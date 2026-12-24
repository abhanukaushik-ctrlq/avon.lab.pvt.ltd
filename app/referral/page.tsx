import Link from "next/link";
import PageHero from "@/components/PageHero";
import Icon from "@/components/Icon";
import EnquiryForm, { type FieldDef } from "@/components/EnquiryForm";
import { pageMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Refer a Business | Avon Food Lab",
  description:
    "Know a business that needs testing? Refer them to Avon Food Lab and help them get compliant, faster.",
  path: "/referral/",
  keywords: ["refer testing lab", "food testing lab referral"],
});

const REFERRAL_STEPS = [
  { n: "01", title: "Share the details", text: "Use the form below or send us the business’s contact details with their permission." },
  { n: "02", title: "We reach out", text: "Our team contacts them, mentions your name, and understands what they need tested." },
  { n: "03", title: "Their project begins", text: "When their first paid project starts, we confirm the referral with you." },
  { n: "04", title: "You receive the benefit", text: "Your referral benefit is arranged as agreed in writing when you refer." },
];

const REFERRAL_FIELDS: FieldDef[] = [
  { name: "yourName", label: "Your name", type: "text", required: true, autoComplete: "name", placeholder: "Your full name", error: "Please enter your name" },
  { name: "yourContact", label: "Your phone or email", type: "text", required: true, placeholder: "How we can reach you", error: "Please enter your phone or email" },
  { name: "company", label: "Referred company", type: "text", required: true, placeholder: "Business or brand name", error: "Please enter the business name" },
  { name: "contactPerson", label: "Contact person", type: "text", required: true, placeholder: "Who should we ask for?", error: "Please enter a contact person" },
  { name: "contactDetails", label: "Their phone or email", type: "text", required: true, placeholder: "Phone or email of the contact", error: "Please enter their contact details" },
  { name: "need", label: "What do they need?", type: "select", options: ["Not sure", "Food testing", "Water testing", "Nutraceutical / AYUSH testing", "Milk & dairy testing", "Cosmetics & herbal testing", "Shelf-life study", "Export testing", "Training or support"], error: "Please select an option" },
  { name: "notes", label: "Anything else", type: "textarea", full: true, rows: 4, placeholder: "Optional context — product, deadline, current lab" },
];

export default function ReferralPage() {
  return (
    <>
      <PageHero
        eyebrow="Referral"
        title={
          <>
            Refer a business. <em>Help them get compliant.</em>
          </>
        }
        lead="Know a brand, factory or exporter that needs reliable testing? Refer them to Avon Food Lab. When their first paid project begins, we’ll thank you with a referral benefit agreed in advance."
        crumbs={[{ name: "Refer a Business" }]}
      >
        <div className="page-hero__actions">
          <Link href="#refer" className="btn btn--primary btn--lg">
            Refer a business <Icon name="arrow" width={17} height={17} />
          </Link>
        </div>
      </PageHero>

      <section className="section">
        <div className="container">
          <div className="sec-head">
            <div>
              <p className="eyebrow">How it works</p>
              <h2 className="sec-title display">Four simple steps.</h2>
            </div>
          </div>
          <ol className="process-grid process-grid--four">
            {REFERRAL_STEPS.map((s) => (
              <li className="process-step" key={s.n}>
                <span className="process-step__num display">{s.n}</span>
                <h3 className="process-step__title">{s.title}</h3>
                <p className="process-step__text">{s.text}</p>
              </li>
            ))}
          </ol>
          <p className="content-note content-note--center">
            Referral benefits and terms are confirmed in writing when you
            submit a referral. Please refer only businesses that have agreed to
            be contacted.
          </p>
        </div>
      </section>

      <section className="section section--alt" id="refer">
        <div className="container split split--form">
          <div className="split__head">
            <p className="eyebrow">Submit a referral</p>
            <h2 className="sec-title display">
              Who should we talk to?
            </h2>
            <p className="lead">
              Share the business’s details and we’ll take it from there. We
              will mention your name when we reach out.
            </p>
            <ul className="check-list check-list--large">
              <li>
                <Icon name="check" width={17} height={17} />
                <span>
                  You can also refer someone by emailing{" "}
                  <a href={`mailto:${SITE.emails.general}`} className="inline-link">
                    {SITE.emails.general}
                  </a>
                  .
                </span>
              </li>
              <li>
                <Icon name="check" width={17} height={17} /> We never contact a
                business that has not agreed to be contacted.
              </li>
            </ul>
          </div>

          <div className="form-card">
            <EnquiryForm
              fields={REFERRAL_FIELDS}
              subject="Referral submitted via website"
              to={SITE.emails.general}
              submitLabel="Submit referral"
              formName="referral"
              eventName="referral_submit"
              consentText="I confirm the referred business is happy to be contacted about testing, and I agree to be contacted about this referral."
            />
          </div>
        </div>
      </section>
    </>
  );
}
