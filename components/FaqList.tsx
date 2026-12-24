import type { Faq } from "@/lib/services";

type Props = {
  faqs: Faq[];
  defaultOpen?: boolean;
  className?: string;
};

export default function FaqList({ faqs, defaultOpen = false, className = "" }: Props) {
  return (
    <div className={`faq-list ${className}`.trim()}>
      {faqs.map((faq, i) => (
        <details key={faq.q} className="faq" open={defaultOpen && i === 0}>
          <summary>
            <span>{faq.q}</span>
            <span className="faq__icon" aria-hidden="true" />
          </summary>
          <div className="faq__body">
            <p>{faq.a}</p>
          </div>
        </details>
      ))}
    </div>
  );
}
