import Link from "next/link";
import Icon from "./Icon";
import { DEFAULT_WA_MESSAGE, SITE, whatsappHref } from "@/lib/site";

export default function MobileBar() {
  return (
    <div className="mobile-bar" role="navigation" aria-label="Quick actions">
      <a href={SITE.phoneHref} className="mobile-bar__item" data-cta="mobile_call">
        <Icon name="phone" width={18} height={18} />
        <span>Call</span>
      </a>
      <a
        href={whatsappHref(DEFAULT_WA_MESSAGE)}
        target="_blank"
        rel="noopener noreferrer"
        className="mobile-bar__item"
        data-cta="mobile_whatsapp"
      >
        <Icon name="whatsapp" width={18} height={18} />
        <span>WhatsApp</span>
      </a>
      <Link href="/quote/" className="mobile-bar__item mobile-bar__item--primary" data-cta="mobile_quote">
        <Icon name="file" width={18} height={18} />
        <span>Get Quote</span>
      </Link>
    </div>
  );
}
