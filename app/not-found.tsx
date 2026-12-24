import Link from "next/link";
import Icon from "@/components/Icon";
import { DEFAULT_WA_MESSAGE, SITE, whatsappHref } from "@/lib/site";

export default function NotFound() {
  return (
    <section className="notfound">
      <div className="container notfound__inner">
        <p className="eyebrow eyebrow--center">404 · Page not found</p>
        <p className="notfound__code display">404</p>
        <h1 className="notfound__title display">
          This page couldn’t be tested. <em>We couldn’t find it.</em>
        </h1>
        <p className="notfound__lead">
          The page may have moved, or the link may be out of date. Try one of
          these instead — or send us your requirement directly.
        </p>
        <div className="notfound__actions">
          <Link href="/" className="btn btn--primary btn--lg">
            Back to home <Icon name="arrow" width={17} height={17} />
          </Link>
          <Link href="/services/" className="btn btn--outline">
            Browse services
          </Link>
          <Link href="/quote/" className="btn btn--outline">
            Get a quote
          </Link>
        </div>
        <ul className="notfound__links">
          <li>
            <Link href="/services/food-testing/">Food testing</Link>
          </li>
          <li>
            <Link href="/services/water-testing/">Water testing</Link>
          </li>
          <li>
            <Link href="/services/nutraceutical-testing/">Nutraceutical testing</Link>
          </li>
          <li>
            <Link href="/compliance-packs/">Compliance Packs</Link>
          </li>
          <li>
            <Link href="/resources/">Resources</Link>
          </li>
          <li>
            <Link href="/contact/">Contact</Link>
          </li>
        </ul>
        <p className="notfound__contact">
          Or reach us:{" "}
          <a href={SITE.phoneHref}>{SITE.phone}</a> ·{" "}
          <a href={whatsappHref(DEFAULT_WA_MESSAGE)} target="_blank" rel="noopener noreferrer">
            WhatsApp
          </a>{" "}
          · <a href={`mailto:${SITE.emails.general}`}>{SITE.emails.general}</a>
        </p>
      </div>
    </section>
  );
}
