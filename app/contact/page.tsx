import Link from "next/link";
import PageHero from "@/components/PageHero";
import Icon from "@/components/Icon";
import EnquiryForm from "@/components/EnquiryForm";
import { pageMetadata } from "@/lib/seo";
import { DEFAULT_WA_MESSAGE, SITE, whatsappHref } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Contact Avon Food Lab | Delhi Testing Lab",
  description:
    "Contact our Delhi lab — address, phone, email, hours and map. C-35/23, Lawrence Road Industrial Area, New Delhi 110035.",
  path: "/contact/",
  keywords: ["Avon Food Lab contact", "food testing lab address Delhi", "testing lab Lawrence Road"],
});

const MAP_SRC = `https://www.google.com/maps?q=${encodeURIComponent(
  "Avon Food Lab Private Limited, C-35/23, Lawrence Road Industrial Area, New Delhi, Delhi 110035",
)}&output=embed`;

const CONTACT_FIELDS = [
  {
    name: "name",
    label: "Name",
    type: "text" as const,
    required: true,
    autoComplete: "name",
    placeholder: "Your full name",
    error: "Please enter your name",
  },
  {
    name: "phone",
    label: "Phone / WhatsApp",
    type: "tel" as const,
    required: true,
    autoComplete: "tel",
    placeholder: "e.g. +91 98XXXXXXXX",
    error: "Enter a valid phone number",
  },
  {
    name: "email",
    label: "Email",
    type: "email" as const,
    required: true,
    autoComplete: "email",
    placeholder: "name@company.com",
    error: "Enter a valid email address",
  },
  {
    name: "company",
    label: "Company",
    type: "text" as const,
    autoComplete: "organization",
    placeholder: "Your business or brand",
  },
  {
    name: "message",
    label: "Message",
    type: "textarea" as const,
    required: true,
    full: true,
    rows: 5,
    placeholder: "How can we help?",
    error: "Please enter a message",
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={
          <>
            Contact <em>Avon Food Lab.</em>
          </>
        }
        lead="For quotes, use the quote form — we reply within 2 business hours (Mon–Sat, 9 AM–7 PM). For everything else, reach us below."
        crumbs={[{ name: "Contact" }]}
      >
        <div className="page-hero__actions">
          <Link href="/quote/" className="btn btn--primary btn--lg" data-cta="contact_quote">
            Get a Quote in 2 Hours <Icon name="arrow" width={17} height={17} />
          </Link>
          <a href={SITE.phoneHref} className="btn btn--outline" data-cta="contact_call">
            <Icon name="phone" width={16} height={16} /> {SITE.phone}
          </a>
        </div>
      </PageHero>

      <section className="section">
        <div className="container">
          <div className="contact-grid">
            <div className="contact-card">
              <span className="contact-card__icon">
                <Icon name="pin" width={22} height={22} />
              </span>
              <h2>Visit us</h2>
              <p>{SITE.address.full}</p>
              <a
                href={SITE.google.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-link"
                data-cta="contact_directions"
              >
                Get directions <Icon name="external" width={14} height={14} />
              </a>
            </div>

            <div className="contact-card">
              <span className="contact-card__icon">
                <Icon name="phone" width={22} height={22} />
              </span>
              <h2>Call us</h2>
              <p className="contact-card__big">
                <a href={SITE.phoneHref}>{SITE.phone}</a>
              </p>
              <p>{SITE.hours}</p>
            </div>

            <div className="contact-card">
              <span className="contact-card__icon">
                <Icon name="mail" width={22} height={22} />
              </span>
              <h2>Email us</h2>
              <p>
                General:{" "}
                <a href={`mailto:${SITE.emails.general}`}>{SITE.emails.general}</a>
                <br />
                Business:{" "}
                <a href={`mailto:${SITE.emails.business}`}>{SITE.emails.business}</a>
              </p>
              <p className="contact-card__small">
                For quotes, the quote form gets you a faster, more accurate answer.
              </p>
            </div>

            <div className="contact-card">
              <span className="contact-card__icon">
                <Icon name="whatsapp" width={22} height={22} />
              </span>
              <h2>WhatsApp</h2>
              <p>Prefer to chat? Send us your product and test requirements.</p>
              <a
                href={whatsappHref(DEFAULT_WA_MESSAGE)}
                target="_blank"
                rel="noopener noreferrer"
                className="text-link"
                data-cta="contact_whatsapp"
              >
                Chat with us <Icon name="arrow" width={14} height={14} />
              </a>
            </div>
          </div>

          <div className="map-card">
            <iframe
              src={MAP_SRC}
              title="Avon Food Lab location on Google Maps"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
            <div className="map-card__strip">
              <p>
                <Icon name="pin" width={16} height={16} /> {SITE.address.full}
              </p>
              <p>
                <Icon name="clock" width={16} height={16} /> {SITE.hours}
              </p>
            </div>
          </div>

          <p className="contact-reg">
            {SITE.legalName} · CIN {SITE.cin} · GSTIN {SITE.gstin}
          </p>
        </div>
      </section>

      <section className="section section--alt" id="message">
        <div className="container split split--form">
          <div className="split__head">
            <p className="eyebrow">General enquiry</p>
            <h2 className="sec-title display">
              Send us a message.
            </h2>
            <p className="lead">
              For partnerships, visits, certificate copies or anything else —
              tell us what you need and we will get back to you on the next
              working day.
            </p>
            <ul className="check-list check-list--large">
              <li>
                <Icon name="check" width={17} height={17} />
                <span>
                  For testing quotes, use the{" "}
                  <Link href="/quote/" className="inline-link">
                    quote form
                  </Link>{" "}
                  — it reaches the right team faster.
                </span>
              </li>
              <li>
                <Icon name="check" width={17} height={17} />
                <span>
                  For urgent work, call{" "}
                  <a href={SITE.phoneHref} className="inline-link">
                    {SITE.phone}
                  </a>
                  .
                </span>
              </li>
              <li>
                <Icon name="check" width={17} height={17} /> Your details are used only to
                respond to this enquiry.
              </li>
            </ul>
          </div>

          <div className="form-card">
            <EnquiryForm
              fields={CONTACT_FIELDS}
              subject="General enquiry via website"
              to={SITE.emails.general}
              submitLabel="Send message"
              formName="contact"
              eventName="contact_submit"
            />
          </div>
        </div>
      </section>
    </>
  );
}
