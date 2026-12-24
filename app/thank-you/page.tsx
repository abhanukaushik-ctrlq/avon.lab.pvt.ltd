import type { Metadata } from "next";
import Link from "next/link";
import Icon from "@/components/Icon";
import ThankYouActions from "@/components/ThankYouActions";
import { DEFAULT_WA_MESSAGE, SITE, whatsappHref } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "Thank you — we’ve got your request | Avon Food Lab" },
  description:
    "Your request has been received. Our team will respond within 2 business hours (Mon–Sat, 9 AM–7 PM).",
  robots: { index: false, follow: true },
};

const STEPS = [
  {
    title: "We confirm the parameter list",
    text: "Our team checks the right tests for your product category and sample requirements.",
  },
  {
    title: "You receive a written quote",
    text: "Parameters, turnaround, price and submission details — all in one place.",
  },
  {
    title: "Samples are submitted or picked up",
    text: "Drop off at the lab, or arrange pickup in Delhi NCR where available.",
  },
  {
    title: "Testing begins — your report follows",
    text: "We keep you updated and answer any questions when the report arrives.",
  },
];

export default function ThankYouPage() {
  return (
    <section className="thanks-page">
      <div className="container thanks-page__inner">
        <span className="thanks-page__icon">
          <Icon name="check" width={34} height={34} />
        </span>
        <p className="eyebrow eyebrow--center">Request received</p>
        <h1 className="thanks-page__title display">
          Thanks — we’ve got your request.
        </h1>
        <p className="thanks-page__lead">
          Our team will review your requirements and respond within 2 business
          hours (Mon–Sat, 9 AM–7 PM). Meanwhile, here’s what to expect next:
        </p>

        <ThankYouActions />

        <ol className="thanks-steps">
          {STEPS.map((s, i) => (
            <li key={s.title}>
              <span className="thanks-steps__num display">{String(i + 1).padStart(2, "0")}</span>
              <h2>{s.title}</h2>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>

        <div className="thanks-page__actions">
          <a href={SITE.phoneHref} className="btn btn--primary" data-cta="thankyou_call">
            <Icon name="phone" width={16} height={16} /> Call {SITE.phone}
          </a>
          <a
            href={whatsappHref(DEFAULT_WA_MESSAGE)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--outline"
            data-cta="thankyou_whatsapp_plain"
          >
            <Icon name="whatsapp" width={16} height={16} /> WhatsApp us
          </a>
          <Link href="/resources/faq/" className="btn btn--outline">
            Read our FAQ
          </Link>
        </div>

        <p className="thanks-page__back">
          <Link href="/">← Back to home</Link>
          <span aria-hidden="true">·</span>
          <Link href="/resources/sample-submission-checklist/">
            Prepare your sample with our checklist
          </Link>
        </p>
      </div>
    </section>
  );
}
