import { SITE, whatsappHref } from "./site";

export const LEAD_STORAGE_KEY = "avon:last-lead";

export type LeadPayload = Record<string, string | boolean>;

export function buildLeadText(payload: LeadPayload): string {
  return Object.entries(payload)
    .filter(([key, value]) => key !== "Consent" && typeof value === "string" && value.trim() !== "")
    .map(([key, value]) => `${key}: ${value}`)
    .join("\n");
}

export type SubmissionResult = {
  ok: boolean;
  mode: "endpoint" | "mailto";
  text: string;
  mailto?: string;
  error?: string;
};

export async function submitEnquiry(
  payload: LeadPayload,
  subject: string,
  to: string,
): Promise<SubmissionResult> {
  const text = buildLeadText(payload);

  if (SITE.formEndpoint) {
    try {
      const res = await fetch(SITE.formEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({ ...payload, _subject: subject }),
      });
      if (!res.ok) {
        return {
          ok: false,
          mode: "endpoint",
          text,
          error:
            "We could not send your enquiry. Please try again or email us directly.",
        };
      }
      return { ok: true, mode: "endpoint", text };
    } catch {
      return {
        ok: false,
        mode: "endpoint",
        text,
        error:
          "Network error. Please check your connection or email us directly.",
      };
    }
  }

  const mailto = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`;
  return { ok: true, mode: "mailto", mailto, text };
}

export function mailtoTo(to: string, subject: string, body: string): string {
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/**
 * Hand a prefilled mailto: link to the browser (desktop mail app or a web
 * mail handler such as Gmail) without navigating the current tab away. If the
 * browser's popup blocker stops it, the page stays put and the success screen
 * still offers the same message via WhatsApp or a direct email link.
 */
export function openMailto(mailto: string) {
  try {
    window.open(mailto, "_blank", "noopener,noreferrer");
  } catch {
    /* ignore — the fallback buttons remain available */
  }
}

export function whatsappForText(text: string): string {
  return whatsappHref(text);
}

export function isEmailValid(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim());
}

export function isPhoneValid(value: string): boolean {
  return /^[+]?[\d][\d\s\-()]{7,17}$/.test(value.trim());
}
