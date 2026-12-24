import Link from "next/link";
import Logo from "./Logo";
import Icon from "./Icon";
import {
  BASE_PATH,
  FOOTER_COMPANY,
  FOOTER_LEGAL,
  FOOTER_SERVICES,
  SITE,
} from "@/lib/site";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <Logo light />
            <p className="footer__tagline">{SITE.tagline}</p>
            <p className="footer__blurb">
              A Delhi-based analytical testing laboratory helping food, water,
              nutraceutical and cosmetic businesses get accurate results and
              compliance-ready reports.
            </p>
            <div className="footer__badges">
              <span className="footer__badge">NABL · {SITE.nabl.certification}</span>
              <span className="footer__badge">Serving businesses since 2011</span>
            </div>
          </div>

          <div className="footer__col">
            <p className="footer__heading">Services</p>
            <ul>
              {FOOTER_SERVICES.map((l) => (
                <li key={l.href}>
                  <Link href={l.href}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer__col">
            <p className="footer__heading">Company</p>
            <ul>
              {FOOTER_COMPANY.map((l) => (
                <li key={l.href}>
                  <Link href={l.href}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer__col footer__col--contact">
            <p className="footer__heading">Contact</p>
            <ul className="footer__contact">
              <li>
                <Icon name="pin" width={16} height={16} />
                <span>{SITE.address.full}</span>
              </li>
              <li>
                <Icon name="phone" width={16} height={16} />
                <a href={SITE.phoneHref}>{SITE.phone}</a>
              </li>
              <li>
                <Icon name="mail" width={16} height={16} />
                <span>
                  <a href={`mailto:${SITE.emails.general}`}>{SITE.emails.general}</a>
                  <br />
                  <a href={`mailto:${SITE.emails.business}`}>{SITE.emails.business}</a>
                </span>
              </li>
              <li>
                <Icon name="clock" width={16} height={16} />
                <span>{SITE.hours}</span>
              </li>
            </ul>
            <Link href="/quote/" className="btn btn--lime btn--sm footer__cta">
              Get a Quote <Icon name="arrow" width={15} height={15} />
            </Link>
          </div>
        </div>

        <div className="footer__smallprint">
          <p>
            NABL accreditation applies to the scope of testing listed in the
            current certificate and scope annexure. Certificate details are
            available on the{" "}
            <Link href="/accreditations/">Accreditations page</Link>.
          </p>
          <p>
            Test reports reflect the results of the sample(s) submitted and
            tested. Reports are not a licence, approval or legal certification.
          </p>
        </div>

        <div className="footer__bottom">
          <p>
            © 2026 {SITE.legalName} · CIN {SITE.cin} · GSTIN {SITE.gstin}
          </p>
          <ul className="footer__legal">
            {FOOTER_LEGAL.map((l) => (
              <li key={l.href}>
                {l.href.endsWith(".xml") ? (
                  <a href={`${BASE_PATH}${l.href}`}>{l.label}</a>
                ) : (
                  <Link href={l.href}>{l.label}</Link>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
