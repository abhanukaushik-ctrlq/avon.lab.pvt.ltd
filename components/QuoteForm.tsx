"use client";

import { Suspense, useRef, useState } from "react";
import type { FormEvent } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import Icon from "./Icon";
import { PACKS } from "@/lib/packs";
import { SITE } from "@/lib/site";
import {
  LEAD_STORAGE_KEY,
  isEmailValid,
  isPhoneValid,
  openMailto,
  submitEnquiry,
  type LeadPayload,
} from "@/lib/forms";
import { track } from "@/lib/track";

const CATEGORIES = [
  "Food & beverage",
  "Water",
  "Nutraceutical / AYUSH / Herbal",
  "Milk & dairy",
  "Cosmetics & personal care",
  "Training & technical support",
  "Other",
];

const TEST_OPTIONS = [
  "Not sure — please advise",
  "Compliance pack / retainer",
  "Microbiological testing",
  "Chemical & physical testing",
  "Contaminant testing (heavy metals, residues, mycotoxins)",
  "Nutritional & labelling parameters",
  "Shelf-life / stability study",
  "Export / buyer-specification testing",
  "Other",
];

const PICKUP_OPTIONS = [
  "No — I'll drop off at the lab",
  "Yes — pick up from my location (Delhi NCR)",
];

const URGENCY_OPTIONS = ["Standard", "Rush — if available"];

const SERVICE_CATEGORY: Record<string, string> = {
  "food-testing": "Food & beverage",
  "water-testing": "Water",
  "nutraceutical-testing": "Nutraceutical / AYUSH / Herbal",
  "milk-dairy-testing": "Milk & dairy",
  "cosmetics-herbal-testing": "Cosmetics & personal care",
  "shelf-life-studies": "Other",
  "export-testing": "Other",
  "training-support": "Training & technical support",
};

type FormState = {
  name: string;
  company: string;
  phone: string;
  email: string;
  category: string;
  product: string;
  tests: string;
  specificTests: string;
  volume: string;
  pickup: string;
  urgency: string;
  notes: string;
};

export default function QuoteForm() {
  return (
    <Suspense fallback={<div className="form-card form-card--loading" aria-hidden="true" />}>
      <QuoteFormInner />
    </Suspense>
  );
}

function QuoteFormInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const formRef = useRef<HTMLFormElement>(null);
  const started = useRef(false);

  const packSlug = searchParams.get("pack") || "";
  const pack = PACKS.find((p) => p.slug === packSlug);
  const serviceSlug = searchParams.get("service") || "";
  const presetCategory = SERVICE_CATEGORY[serviceSlug] || "";

  const [data, setData] = useState<FormState>({
    name: "",
    company: "",
    phone: "",
    email: "",
    category: presetCategory,
    product: "",
    tests: pack ? "Compliance pack / retainer" : "Not sure — please advise",
    specificTests: "",
    volume: "",
    pickup: PICKUP_OPTIONS[0],
    urgency: URGENCY_OPTIONS[0],
    notes: "",
  });
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const update = (name: keyof FormState, value: string) => {
    if (!started.current) {
      started.current = true;
      track("form_start", { form: "quote" });
    }
    setData((d) => ({ ...d, [name]: value }));
    if (errors[name]) setErrors((e) => ({ ...e, [name]: "" }));
  };

  const validate = () => {
    const next: Record<string, string> = {};
    if (!data.name.trim()) next.name = "Please enter your name";
    if (!data.company.trim()) next.company = "Please enter your company name";
    if (!isPhoneValid(data.phone)) next.phone = "Enter a valid phone number";
    if (!isEmailValid(data.email)) next.email = "Enter a valid email address";
    if (!data.category) next.category = "Please select a category";
    if (!data.product.trim()) next.product = "Please describe your product";
    if (!consent) next.consent = "Please accept to continue";
    setErrors(next);
    return next;
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const next = validate();
    const first = Object.keys(next)[0];
    if (first) {
      if (first === "consent") {
        formRef.current?.querySelector<HTMLInputElement>('input[name="consent"]')?.focus();
      } else {
        formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      }
      return;
    }

    setStatus("sending");
    setErrorMessage("");

    const payload: LeadPayload = {
      "Full name": data.name.trim(),
      "Company name": data.company.trim(),
      "Phone / WhatsApp": data.phone.trim(),
      Email: data.email.trim(),
      "Product category": data.category,
      "Product description": data.product.trim(),
      "Tests required": data.tests,
      "Specific tests or standards": data.specificTests.trim(),
      "Batch volume / frequency": data.volume.trim(),
      "Sample pickup needed": data.pickup,
      Urgency: data.urgency,
      "Anything else": data.notes.trim(),
      ...(pack ? { "Pack requested": pack.name } : {}),
      Consent: "Yes",
    };

    const subject = `Quote request — ${pack ? pack.name : data.category} — ${data.company.trim()}`;
    const result = await submitEnquiry(payload, subject, SITE.emails.business);

    if (!result.ok) {
      setStatus("error");
      setErrorMessage(result.error || "Something went wrong. Please email us directly.");
      return;
    }

    try {
      sessionStorage.setItem(
        LEAD_STORAGE_KEY,
        JSON.stringify({ payload, packSlug: pack?.slug || "", at: Date.now() }),
      );
    } catch {
      /* storage may be unavailable in private mode */
    }

    track("generate_lead", {
      form: "quote",
      pack: pack?.slug || "none",
      category: data.category,
      urgency: data.urgency,
    });

    if (result.mode === "mailto" && result.mailto) {
      openMailto(result.mailto);
    }
    router.push("/thank-you/");
  };

  return (
    <form ref={formRef} className="form-card" onSubmit={onSubmit} noValidate>
      {pack && (
        <div className="quote-pack">
          <div>
            <p className="eyebrow eyebrow--plain">Requesting pricing for</p>
            <p className="quote-pack__name">{pack.name}</p>
          </div>
          <Link href={`/compliance-packs/#${pack.slug}`} className="text-link">
            View pack <Icon name="arrow" width={14} height={14} />
          </Link>
        </div>
      )}

      <fieldset className="form-section">
        <legend>
          <span className="form-section__num">01</span> About you
        </legend>
        <div className="form-grid">
          <div className={`field${errors.name ? " field--error" : ""}`}>
            <label htmlFor="q-name">Full name *</label>
            <input
              id="q-name"
              name="name"
              type="text"
              autoComplete="name"
              placeholder="e.g. Ananya Sharma"
              value={data.name}
              onChange={(e) => update("name", e.target.value)}
              aria-invalid={!!errors.name}
              aria-describedby={errors.name ? "q-name-err" : undefined}
            />
            {errors.name && (
              <p className="field__error" id="q-name-err" role="alert">
                {errors.name}
              </p>
            )}
          </div>

          <div className={`field${errors.company ? " field--error" : ""}`}>
            <label htmlFor="q-company">Company name *</label>
            <input
              id="q-company"
              name="company"
              type="text"
              autoComplete="organization"
              placeholder="Your business or brand"
              value={data.company}
              onChange={(e) => update("company", e.target.value)}
              aria-invalid={!!errors.company}
              aria-describedby={errors.company ? "q-company-err" : undefined}
            />
            {errors.company && (
              <p className="field__error" id="q-company-err" role="alert">
                {errors.company}
              </p>
            )}
          </div>

          <div className={`field${errors.phone ? " field--error" : ""}`}>
            <label htmlFor="q-phone">Phone / WhatsApp *</label>
            <input
              id="q-phone"
              name="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              placeholder="e.g. +91 98XXXXXXXX"
              value={data.phone}
              onChange={(e) => update("phone", e.target.value)}
              aria-invalid={!!errors.phone}
              aria-describedby={errors.phone ? "q-phone-err" : undefined}
            />
            {errors.phone && (
              <p className="field__error" id="q-phone-err" role="alert">
                {errors.phone}
              </p>
            )}
          </div>

          <div className={`field${errors.email ? " field--error" : ""}`}>
            <label htmlFor="q-email">Work email *</label>
            <input
              id="q-email"
              name="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              placeholder="name@company.com"
              value={data.email}
              onChange={(e) => update("email", e.target.value)}
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? "q-email-err" : undefined}
            />
            {errors.email && (
              <p className="field__error" id="q-email-err" role="alert">
                {errors.email}
              </p>
            )}
          </div>
        </div>
      </fieldset>

      <fieldset className="form-section">
        <legend>
          <span className="form-section__num">02</span> What you need tested
        </legend>
        <div className="form-grid">
          <div className={`field${errors.category ? " field--error" : ""}`}>
            <label htmlFor="q-category">Product category *</label>
            <select
              id="q-category"
              name="category"
              value={data.category}
              onChange={(e) => update("category", e.target.value)}
              aria-invalid={!!errors.category}
              aria-describedby={errors.category ? "q-category-err" : undefined}
            >
              <option value="">— Choose —</option>
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
            {errors.category && (
              <p className="field__error" id="q-category-err" role="alert">
                {errors.category}
              </p>
            )}
          </div>

          <div className="field">
            <label htmlFor="q-tests">
              Tests required <span className="field__optional">(optional)</span>
            </label>
            <select
              id="q-tests"
              name="tests"
              value={data.tests}
              onChange={(e) => update("tests", e.target.value)}
            >
              {TEST_OPTIONS.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>

          <div className={`field field--full${errors.product ? " field--error" : ""}`}>
            <label htmlFor="q-product">Product description *</label>
            <textarea
              id="q-product"
              name="product"
              rows={3}
              placeholder="Product name, variant, key ingredients or formulation"
              value={data.product}
              onChange={(e) => update("product", e.target.value)}
              aria-invalid={!!errors.product}
              aria-describedby={errors.product ? "q-product-err" : "q-product-help"}
            />
            {!errors.product && (
              <p className="field__help" id="q-product-help">
                A sentence or two is enough — our team will confirm the exact scope with you.
              </p>
            )}
            {errors.product && (
              <p className="field__error" id="q-product-err" role="alert">
                {errors.product}
              </p>
            )}
          </div>

          <div className="field">
            <label htmlFor="q-specific">
              Specific tests or standards <span className="field__optional">(optional)</span>
            </label>
            <input
              id="q-specific"
              name="specificTests"
              type="text"
              placeholder="e.g. FSSAI list, buyer spec, label claims"
              value={data.specificTests}
              onChange={(e) => update("specificTests", e.target.value)}
            />
          </div>

          <div className="field">
            <label htmlFor="q-volume">
              Batch volume / frequency <span className="field__optional">(optional)</span>
            </label>
            <input
              id="q-volume"
              name="volume"
              type="text"
              placeholder="e.g. 2 batches per month"
              value={data.volume}
              onChange={(e) => update("volume", e.target.value)}
            />
          </div>

          <div className="field field--full">
            <span className="field__label" id="q-pickup-label">
              Sample pickup needed?
            </span>
            <div className="chip-row" role="radiogroup" aria-labelledby="q-pickup-label">
              {PICKUP_OPTIONS.map((opt) => (
                <label className="chip-radio" key={opt}>
                  <input
                    type="radio"
                    name="pickup"
                    value={opt}
                    checked={data.pickup === opt}
                    onChange={() => update("pickup", opt)}
                  />
                  <span>{opt}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="field field--full">
            <span className="field__label" id="q-urgency-label">
              Urgency
            </span>
            <div className="chip-row" role="radiogroup" aria-labelledby="q-urgency-label">
              {URGENCY_OPTIONS.map((opt) => (
                <label className="chip-radio" key={opt}>
                  <input
                    type="radio"
                    name="urgency"
                    value={opt}
                    checked={data.urgency === opt}
                    onChange={() => update("urgency", opt)}
                  />
                  <span>{opt}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="field field--full">
            <label htmlFor="q-notes">
              Anything else? <span className="field__optional">(optional)</span>
            </label>
            <textarea
              id="q-notes"
              name="notes"
              rows={3}
              placeholder="Destination market, buyer specification, deadlines"
              value={data.notes}
              onChange={(e) => update("notes", e.target.value)}
            />
          </div>
        </div>
      </fieldset>

      <div className={`field field--full${errors.consent ? " field--error" : ""}`}>
        <label className="checkbox">
          <input
            type="checkbox"
            name="consent"
            checked={consent}
            onChange={(e) => {
              setConsent(e.target.checked);
              if (errors.consent) setErrors((er) => ({ ...er, consent: "" }));
            }}
            aria-invalid={!!errors.consent}
          />
          <span>
            I agree to be contacted about this enquiry.{" "}
            <Link href="/privacy-policy/">Privacy Policy</Link>
          </span>
        </label>
        {errors.consent && (
          <p className="field__error" role="alert">
            {errors.consent}
          </p>
        )}
      </div>

      {status === "error" && (
        <p className="form__error" role="alert">
          {errorMessage} Email{" "}
          <a href={`mailto:${SITE.emails.business}`}>{SITE.emails.business}</a> or call{" "}
          <a href={SITE.phoneHref}>{SITE.phone}</a>.
        </p>
      )}

      <div className="form__footer">
        <button type="submit" className="btn btn--primary btn--lg" disabled={status === "sending"}>
          {status === "sending" ? "Sending…" : "Get my quote"}
          {status !== "sending" && <Icon name="arrow" width={17} height={17} />}
        </button>
        <p className="form__note">
          No spam. Your details are used only to respond to this enquiry.
        </p>
      </div>
    </form>
  );
}
