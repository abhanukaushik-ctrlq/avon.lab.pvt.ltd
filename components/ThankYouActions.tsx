"use client";

import { useMemo, useSyncExternalStore } from "react";
import Icon from "./Icon";
import { SITE, whatsappHref } from "@/lib/site";
import {
  buildLeadText,
  LEAD_STORAGE_KEY,
  mailtoTo,
  type LeadPayload,
} from "@/lib/forms";

type Stored = {
  payload: LeadPayload;
  packSlug: string;
  at: number;
};

function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener("avon-lead", onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener("avon-lead", onChange);
  };
}

function readRaw(): string | null {
  try {
    return sessionStorage.getItem(LEAD_STORAGE_KEY);
  } catch {
    return null;
  }
}

export default function ThankYouActions() {
  // Raw string snapshot is a primitive, so it is referentially stable.
  const raw = useSyncExternalStore(subscribe, readRaw, () => null);
  const stored = useMemo<Stored | null>(() => {
    if (!raw) return null;
    try {
      const parsed = JSON.parse(raw) as Stored;
      return parsed && parsed.payload ? parsed : null;
    } catch {
      return null;
    }
  }, [raw]);

  if (!stored) return null;

  const text = buildLeadText(stored.payload);
  const subject = `Quote request — ${stored.payload["Company name"] || "Website"}`;
  const mail = mailtoTo(SITE.emails.business, subject, text);

  return (
    <div className="thanks-actions">
      <p className="eyebrow eyebrow--plain">One more step</p>
      <h2>Finish sending your enquiry</h2>
      <p>
        Your email app should have opened with your enquiry ready to send — just
        press send there. If it didn’t open, or you’d rather use WhatsApp, tap a
        button below: your details are already filled in.
      </p>
      <div className="thanks-actions__buttons">
        <a
          href={whatsappHref(`Hi Avon Food Lab,\n\n${text}`)}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn--lime"
          data-cta="thankyou_whatsapp"
        >
          <Icon name="whatsapp" width={17} height={17} /> Send on WhatsApp
        </a>
        <a href={mail} className="btn btn--outline" data-cta="thankyou_email">
          <Icon name="mail" width={17} height={17} /> Send by email
        </a>
      </div>
      <details className="thanks-actions__summary">
        <summary>Review what will be sent</summary>
        <pre>{text}</pre>
      </details>
    </div>
  );
}
