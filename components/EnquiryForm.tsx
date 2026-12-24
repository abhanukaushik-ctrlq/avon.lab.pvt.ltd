"use client";

import { useRef, useState } from "react";
import type { FormEvent, ReactNode } from "react";
import Link from "next/link";
import Icon from "./Icon";
import {
  isEmailValid,
  isPhoneValid,
  openMailto,
  submitEnquiry,
  whatsappForText,
  type LeadPayload,
} from "@/lib/forms";
import { track } from "@/lib/track";

export type FieldDef = {
  name: string;
  label: string;
  type?: "text" | "email" | "tel" | "textarea" | "select";
  required?: boolean;
  placeholder?: string;
  help?: string;
  error?: string;
  options?: string[];
  full?: boolean;
  rows?: number;
  autoComplete?: string;
};

type Props = {
  fields: FieldDef[];
  subject: string;
  to: string;
  submitLabel: string;
  formName: string;
  eventName?: string;
  consentText?: string;
  footerNote?: ReactNode;
};

export default function EnquiryForm({
  fields,
  subject,
  to,
  submitLabel,
  formName,
  eventName = "enquiry_submit",
  consentText = "I agree to be contacted about this enquiry.",
  footerNote,
}: Props) {
  const [values, setValues] = useState<Record<string, string>>({});
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [message, setMessage] = useState("");
  const [waLink, setWaLink] = useState("");
  const [mailLink, setMailLink] = useState("");
  const started = useRef(false);
  const formRef = useRef<HTMLFormElement>(null);

  const setValue = (name: string, value: string) => {
    if (!started.current) {
      started.current = true;
      track("form_start", { form: formName });
    }
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name]) setErrors((e) => ({ ...e, [name]: "" }));
  };

  const validate = () => {
    const next: Record<string, string> = {};
    for (const f of fields) {
      const val = (values[f.name] || "").trim();
      if (f.required && !val) {
        next[f.name] = f.error || `Please enter ${f.label.toLowerCase()}`;
        continue;
      }
      if (val && f.type === "email" && !isEmailValid(val)) {
        next[f.name] = "Enter a valid email address";
      }
      if (val && f.type === "tel" && !isPhoneValid(val)) {
        next[f.name] = "Enter a valid phone number";
      }
    }
    if (!consent) next.consent = "Please accept to continue";
    setErrors(next);
    return next;
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const next = validate();
    const firstError = Object.keys(next)[0];
    if (firstError) {
      const el = formRef.current?.querySelector<HTMLElement>(`[name="${firstError}"]`);
      el?.focus();
      return;
    }

    setStatus("sending");
    setMessage("");

    const payload: LeadPayload = { "Form": formName };
    for (const f of fields) {
      const val = (values[f.name] || "").trim();
      if (val) payload[f.label] = val;
    }
    payload.Consent = "Yes";

    const result = await submitEnquiry(payload, subject, to);
    if (!result.ok) {
      setStatus("error");
      setMessage(result.error || "Something went wrong. Please email us directly.");
      return;
    }

    track(eventName, { form: formName });
    if (result.mode === "mailto" && result.mailto) {
      setMailLink(result.mailto);
      setWaLink(whatsappForText(`Hi Avon Food Lab,\n\n${result.text}`));
      openMailto(result.mailto);
    }
    setStatus("done");
  };

  if (status === "done") {
    return (
      <div className="form-success" role="status">
        <span className="form-success__icon">
          <Icon name="check" width={24} height={24} />
        </span>
        <h3>Thanks — we’ve got your message.</h3>
        <p>
          {message ||
            "Your email app should have opened with your details ready to send. If it did not, use the buttons below — or email us directly."}
        </p>
        <div className="form-success__actions">
          {waLink && (
            <a
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--lime"
              data-cta="form_success_whatsapp"
            >
              <Icon name="whatsapp" width={16} height={16} /> Send on WhatsApp
            </a>
          )}
          {mailLink && (
            <a href={mailLink} className="btn btn--outline" data-cta="form_success_email">
              <Icon name="mail" width={16} height={16} /> Re-open email
            </a>
          )}
        </div>
        <p className="form-success__small">
          Prefer to talk? Call{" "}
          <a href="tel:+911145202222">+91-11-45202222</a> (Mon–Sat, 9 AM–7 PM).
        </p>
      </div>
    );
  }

  return (
    <form ref={formRef} className="form" onSubmit={onSubmit} noValidate>
      <div className="form-grid">
        {fields.map((f) => {
          const id = `${formName}-${f.name}`;
          const err = errors[f.name];
          return (
            <div
              key={f.name}
              className={`field${f.full ? " field--full" : ""}${err ? " field--error" : ""}`}
            >
              <label htmlFor={id}>
                {f.label}
                {f.required ? <span aria-hidden="true"> *</span> : <span className="field__optional"> (optional)</span>}
              </label>
              {f.type === "textarea" ? (
                <textarea
                  id={id}
                  name={f.name}
                  rows={f.rows || 4}
                  placeholder={f.placeholder}
                  value={values[f.name] || ""}
                  onChange={(e) => setValue(f.name, e.target.value)}
                  aria-invalid={!!err}
                  aria-describedby={err ? `${id}-err` : undefined}
                />
              ) : f.type === "select" ? (
                <select
                  id={id}
                  name={f.name}
                  value={values[f.name] || ""}
                  onChange={(e) => setValue(f.name, e.target.value)}
                  aria-invalid={!!err}
                  aria-describedby={err ? `${id}-err` : undefined}
                >
                  <option value="">Choose…</option>
                  {(f.options || []).map((o) => (
                    <option key={o} value={o}>
                      {o}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  id={id}
                  name={f.name}
                  type={f.type || "text"}
                  placeholder={f.placeholder}
                  value={values[f.name] || ""}
                  onChange={(e) => setValue(f.name, e.target.value)}
                  autoComplete={f.autoComplete}
                  aria-invalid={!!err}
                  aria-describedby={err ? `${id}-err` : f.help ? `${id}-help` : undefined}
                />
              )}
              {f.help && !err && (
                <p className="field__help" id={`${id}-help`}>
                  {f.help}
                </p>
              )}
              {err && (
                <p className="field__error" id={`${id}-err`} role="alert">
                  {err}
                </p>
              )}
            </div>
          );
        })}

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
              {consentText} <Link href="/privacy-policy/">Privacy Policy</Link>
            </span>
          </label>
          {errors.consent && (
            <p className="field__error" role="alert">
              {errors.consent}
            </p>
          )}
        </div>
      </div>

      {status === "error" && (
        <p className="form__error" role="alert">
          {message} Email <a href={`mailto:${to}`}>{to}</a> or call{" "}
          <a href="tel:+911145202222">+91-11-45202222</a>.
        </p>
      )}

      <div className="form__footer">
        <button type="submit" className="btn btn--primary btn--lg" disabled={status === "sending"}>
          {status === "sending" ? "Sending…" : submitLabel}
          {status !== "sending" && <Icon name="arrow" width={17} height={17} />}
        </button>
        {footerNote && <p className="form__note">{footerNote}</p>}
      </div>
    </form>
  );
}
