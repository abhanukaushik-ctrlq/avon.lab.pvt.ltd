import Link from "next/link";
import PageHero from "@/components/PageHero";
import Icon from "@/components/Icon";
import EnquiryForm, { type FieldDef } from "@/components/EnquiryForm";
import { pageMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Testing Partners & Consultants | Avon Food Lab",
  description:
    "For consultants, CAs, FSSAI and export advisors — partner with Avon Food Lab for priority coordination and volume support.",
  path: "/partners/",
  keywords: ["testing lab partner India", "FSSAI consultant lab partner", "white label food testing"],
});

const PARTNER_STEPS = [
  { n: "01", title: "Tell us about your client base", text: "Share the categories you work with and the kind of testing your clients usually need." },
  { n: "02", title: "Agree a simple arrangement", text: "We agree referral or partner terms — communication, coordination and volume terms — in writing." },
  { n: "03", title: "Send requirements easily", text: "Send client requirements by email or WhatsApp with a single point of contact at our lab." },
  { n: "04", title: "We coordinate the testing", text: "We keep you updated on scope, turnaround and reports so you can keep your client informed." },
];

const BENEFITS = [
  {
    icon: "phone" as const,
    title: "One coordination point",
    text: "A named contact at the lab who knows your clients and their scopes.",
  },
  {
    icon: "clock" as const,
    title: "Priority scheduling",
    text: "Priority sample scheduling where operationally feasible.",
  },
  {
    icon: "file" as const,
    title: "Reports clients understand",
    text: "Clear, structured reports you can forward to your client without translation.",
  },
  {
    icon: "shield" as const,
    title: "Volume-based terms",
    text: "Transparent terms agreed in advance as your client volume grows.",
  },
];

const PARTNER_ROLES = [
  "FSSAI / food safety consultant",
  "QA / QC consultant",
  "Export agent or merchant exporter",
  "Chartered accountant / business advisor",
  "Other",
];

const PARTNER_FIELDS: FieldDef[] = [
  { name: "name", label: "Full name", type: "text", required: true, autoComplete: "name", placeholder: "Your name", error: "Please enter your name" },
  { name: "firm", label: "Firm / company", type: "text", required: true, autoComplete: "organization", placeholder: "Firm or practice name", error: "Please enter your firm name" },
  { name: "role", label: "Your role", type: "select", required: true, options: PARTNER_ROLES, error: "Please select your role" },
  { name: "city", label: "City", type: "text", required: true, autoComplete: "address-level2", placeholder: "e.g. New Delhi", error: "Please enter your city" },
  { name: "phone", label: "Phone / WhatsApp", type: "tel", required: true, autoComplete: "tel", placeholder: "e.g. +91 98XXXXXXXX", error: "Enter a valid phone number" },
  { name: "email", label: "Email", type: "email", required: true, autoComplete: "email", placeholder: "name@firm.com", error: "Enter a valid email address" },
  { name: "clients", label: "Clients per month", type: "text", placeholder: "e.g. 4–6 clients" },
  { name: "message", label: "Anything else", type: "textarea", full: true, rows: 4, placeholder: "Categories you work with, typical client needs, questions" },
];

export default function PartnersPage() {
  return (
    <>
      <PageHero
        eyebrow="Partners"
        title={
          <>
            Work with us — for <em>consultants &amp; advisors.</em>
          </>
        }
        lead="If you advise food, nutraceutical, water or export businesses, we make testing easy to coordinate for your clients — with one lab for multiple categories and clear communication."
        crumbs={[{ name: "Partners" }]}
      >
        <div className="page-hero__actions">
          <Link href="#become-a-partner" className="btn btn--primary btn--lg">
            Become a partner <Icon name="arrow" width={17} height={17} />
          </Link>
          <a href={SITE.phoneHref} className="btn btn--outline">
            <Icon name="phone" width={16} height={16} /> {SITE.phone}
          </a>
        </div>
      </PageHero>

      <section className="section">
        <div className="container">
          <div className="sec-head">
            <div>
              <p className="eyebrow">What partners get</p>
              <h2 className="sec-title display">
                One lab your clients can rely on — one contact you can call.
              </h2>
            </div>
          </div>
          <div className="retainer-grid retainer-grid--four">
            {BENEFITS.map((b) => (
              <div className="retainer-item" key={b.title}>
                <span className="retainer-item__icon">
                  <Icon name={b.icon} width={20} height={20} />
                </span>
                <h3>{b.title}</h3>
                <p>{b.text}</p>
              </div>
            ))}
          </div>
          <p className="content-note content-note--center">
            Partner terms, including any commercial arrangement, are agreed in
            writing before work begins.
          </p>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <div className="sec-head">
            <div>
              <p className="eyebrow">How it works</p>
              <h2 className="sec-title display">Simple to set up.</h2>
            </div>
          </div>
          <ol className="process-grid process-grid--four">
            {PARTNER_STEPS.map((s) => (
              <li className="process-step" key={s.n}>
                <span className="process-step__num display">{s.n}</span>
                <h3 className="process-step__title">{s.title}</h3>
                <p className="process-step__text">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section" id="become-a-partner">
        <div className="container split split--form">
          <div className="split__head">
            <p className="eyebrow">Become a partner</p>
            <h2 className="sec-title display">
              Tell us about your practice.
            </h2>
            <p className="lead">
              Share a little about the clients you advise and the categories you
              work with. Our team will get in touch to discuss a simple
              arrangement.
            </p>
            <ul className="check-list check-list--large">
              <li>
                <Icon name="check" width={17} height={17} /> For FSSAI consultants, QA
                advisors, export agents and CAs.
              </li>
              <li>
                <Icon name="check" width={17} height={17} /> One lab for food, water,
                nutraceuticals, dairy and cosmetics.
              </li>
              <li>
                <Icon name="check" width={17} height={17} /> Terms agreed in writing before
                any client work begins.
              </li>
            </ul>
          </div>

          <div className="form-card">
            <EnquiryForm
              fields={PARTNER_FIELDS}
              subject="Partner application via website"
              to={SITE.emails.business}
              submitLabel="Submit partner enquiry"
              formName="partner"
              eventName="partner_submit"
            />
          </div>
        </div>
      </section>
    </>
  );
}
