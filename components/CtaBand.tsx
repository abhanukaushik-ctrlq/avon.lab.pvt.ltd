import Link from "next/link";
import Icon from "./Icon";
import { DEFAULT_WA_MESSAGE, SITE, whatsappHref } from "@/lib/site";

type Props = {
  title?: string;
  text?: string;
};

export default function CtaBand({
  title = "Tell us what you need tested.",
  text = "Share your product and test requirements — we’ll reply within 2 business hours (Mon–Sat, 9 AM–7 PM).",
}: Props) {
  return (
    <section className="cta-band" aria-label="Get a quote">
      <div className="container cta-band__inner">
        <div>
          <p className="eyebrow eyebrow--plain eyebrow--ink">Next step</p>
          <h2 className="cta-band__title">{title}</h2>
          <p className="cta-band__text">{text}</p>
        </div>
        <div className="cta-band__actions">
          <Link href="/quote/" className="btn btn--ink btn--lg" data-cta="cta_band_quote">
            Get a Quote in 2 Hours <Icon name="arrow" width={18} height={18} />
          </Link>
          <a href={SITE.phoneHref} className="btn btn--outline-dark" data-cta="cta_band_call">
            <Icon name="phone" width={16} height={16} /> {SITE.phone}
          </a>
          <a
            href={whatsappHref(DEFAULT_WA_MESSAGE)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--outline-dark"
            data-cta="cta_band_whatsapp"
          >
            <Icon name="whatsapp" width={16} height={16} /> WhatsApp us
          </a>
        </div>
      </div>
    </section>
  );
}
