"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

// The menu remembers which path it was opened on, so navigating closes it
// without needing a state-syncing effect.
import Logo from "./Logo";
import Icon from "./Icon";
import {
  BASE_PATH,
  DEFAULT_WA_MESSAGE,
  NAV_LINKS,
  SITE,
  whatsappHref,
} from "@/lib/site";
import { SERVICES } from "@/lib/services";

function normalize(path: string) {
  let p = path;
  if (BASE_PATH && p.startsWith(BASE_PATH)) p = p.slice(BASE_PATH.length);
  return p || "/";
}

export default function Header() {
  const [openPath, setOpenPath] = useState<string | null>(null);
  const rawPath = usePathname();
  const pathname = normalize(rawPath || "/");
  const open = openPath === pathname;
  const setOpen = (next: boolean) => setOpenPath(next ? pathname : null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenPath(null);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (href: string) => {
    const base = href.replace(/\/$/, "");
    return pathname === href || pathname === base || pathname.startsWith(base + "/");
  };

  return (
    <>
      <div className="utility">
        <div className="container utility__inner">
          <p className="utility__note">
            <span className="dot dot--acid" aria-hidden="true" />
            {SITE.descriptor} · New Delhi
          </p>
          <div className="utility__links">
            <a href={SITE.phoneHref}>
              <Icon name="phone" width={14} height={14} /> {SITE.phone}
            </a>
            <span className="utility__sep" aria-hidden="true" />
            <span className="utility__hours">
              <Icon name="clock" width={14} height={14} /> {SITE.hours}
            </span>
          </div>
        </div>
      </div>

      <header className="site-header">
        <div className="container header__inner">
          <Logo />

          <nav className="nav" aria-label="Primary">
            <div className="nav__item nav__item--has-menu">
              <Link
                href="/services/"
                className={`nav__link${isActive("/services/") ? " is-active" : ""}`}
              >
                Services
                <Icon name="chevron" width={14} height={14} />
              </Link>
              <div className="mega" role="group" aria-label="Testing services">
                <div className="mega__inner">
                  <div className="mega__links">
                    {SERVICES.map((s) => (
                      <Link key={s.slug} href={`/services/${s.slug}/`} className="mega__link">
                        <span>{s.name}</span>
                        <Icon name="arrow" width={15} height={15} />
                      </Link>
                    ))}
                  </div>
                  <div className="mega__promo">
                    <p className="eyebrow eyebrow--plain">Not sure what you need?</p>
                    <p className="mega__promo-text">
                      Tell us your product and goal. We will define the scope before you pay
                      for anything extra.
                    </p>
                    <Link href="/quote/" className="text-link">
                      Talk to our team <Icon name="arrow" width={15} height={15} />
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {NAV_LINKS.filter((l) => l.href !== "/services/").map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`nav__link${isActive(link.href) ? " is-active" : ""}`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="header__actions">
            <Link href="/quote/" className="btn btn--primary btn--sm header__cta">
              Get a Quote <Icon name="arrow" width={16} height={16} />
            </Link>
            <button
              type="button"
              className="nav-toggle"
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen(!open)}
            >
              <Icon name={open ? "close" : "menu"} width={22} height={22} />
            </button>
          </div>
        </div>

        {open && (
          <div className="mobile-nav" id="mobile-nav">
            <nav className="container" aria-label="Mobile">
              <Link href="/" className="mobile-nav__link">
                Home
              </Link>
              <p className="mobile-nav__label">Services</p>
              <div className="mobile-nav__sub">
                {SERVICES.map((s) => (
                  <Link key={s.slug} href={`/services/${s.slug}/`} className="mobile-nav__sublink">
                    {s.name}
                  </Link>
                ))}
                <Link href="/services/" className="mobile-nav__sublink mobile-nav__sublink--all">
                  All services <Icon name="arrow" width={14} height={14} />
                </Link>
              </div>
              {NAV_LINKS.filter((l) => l.href !== "/services/").map((link) => (
                <Link key={link.href} href={link.href} className="mobile-nav__link">
                  {link.label}
                </Link>
              ))}
              <div className="mobile-nav__cta">
                <Link href="/quote/" className="btn btn--lime btn--block">
                  Get a Quote in 2 Hours <Icon name="arrow" width={16} height={16} />
                </Link>
                <div className="mobile-nav__contact">
                  <a href={SITE.phoneHref} className="btn btn--outline-light btn--sm">
                    <Icon name="phone" width={15} height={15} /> Call
                  </a>
                  <a
                    href={whatsappHref(DEFAULT_WA_MESSAGE)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--outline-light btn--sm"
                  >
                    <Icon name="whatsapp" width={15} height={15} /> WhatsApp
                  </a>
                </div>
                <p className="mobile-nav__hours">
                  <Icon name="clock" width={14} height={14} /> {SITE.hours}
                </p>
              </div>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
