"use client";

import { useEffect, useSyncExternalStore } from "react";
import Link from "next/link";
import Script from "next/script";
import { SITE } from "@/lib/site";
import { track } from "@/lib/track";

type Choice = "granted" | "denied" | null;
const KEY = "avon-cookie-consent";
const EVENT = "avon-consent-change";

function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(EVENT, onChange);
  };
}

function readChoice(): Choice {
  try {
    const v = localStorage.getItem(KEY);
    return v === "granted" || v === "denied" ? v : null;
  } catch {
    return null;
  }
}

const subscribeMounted = () => () => {};

export default function CookieConsent() {
  // useSyncExternalStore keeps the server snapshot (and first client render)
  // consistent during hydration, then reads the real preference.
  const choice = useSyncExternalStore(subscribe, readChoice, () => null);
  const mounted = useSyncExternalStore(
    subscribeMounted,
    () => true,
    () => false,
  );

  useEffect(() => {
    if (!mounted) return;
    const onClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const el = target?.closest?.("[data-cta]") as HTMLElement | null;
      if (el) {
        track("cta_click", {
          cta: el.dataset.cta || "unknown",
          page_path: window.location.pathname,
        });
      }
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [mounted]);

  const decide = (v: "granted" | "denied") => {
    try {
      localStorage.setItem(KEY, v);
    } catch {
      /* ignore */
    }
    window.dispatchEvent(new Event(EVENT));
  };

  return (
    <>
      {choice === "granted" && SITE.gaId && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${SITE.gaId}`}
            strategy="afterInteractive"
          />
          <Script id="ga4-init" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${SITE.gaId}',{send_page_view:true});`}
          </Script>
        </>
      )}

      {mounted && choice === null && (
        <div className="cookie-banner" role="dialog" aria-label="Cookie preferences">
          <p>
            We use cookies for analytics to understand how our website is used.
            You can accept or decline.{" "}
            <Link href="/privacy-policy/">Privacy Policy</Link>
          </p>
          <div className="cookie-banner__actions">
            <button
              type="button"
              className="btn btn--primary btn--xs"
              onClick={() => decide("granted")}
            >
              Accept
            </button>
            <button
              type="button"
              className="btn btn--outline btn--xs"
              onClick={() => decide("denied")}
            >
              Decline
            </button>
          </div>
        </div>
      )}
    </>
  );
}
