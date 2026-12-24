import LegalPage from "@/components/LegalPage";
import { pageMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Refund & Cancellation Policy | Avon Food Lab",
  description:
    "How cancellations, rescheduling, refunds and retests are handled for Avon Food Lab testing services.",
  path: "/refund-cancellation/",
});

export default function RefundCancellationPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Refund & Cancellation Policy"
      updated="December 2026"
      lead="Testing is a time- and resource-intensive service. This policy explains how we handle cancellations, rescheduling, refunds and retests fairly for both sides."
    >
      <h2>1. Where this policy applies</h2>
      <p>
        This policy applies to testing services, retainers and compliance packs
        provided by {SITE.legalName}. Where your written quote or proposal
        contains specific terms on cancellation or refunds, those terms prevail
        over this general policy.
      </p>

      <h2>2. Cancellation before testing begins</h2>
      <ul>
        <li>
          If you cancel before we have received the sample and before testing
          has been scheduled or consumables have been arranged, any amount paid
          for that cancelled scope is refundable in full or can be adjusted
          against a future quote.
        </li>
        <li>
          If you cancel after testing has been scheduled and mobilised, we may
          deduct reasonable costs already incurred, such as consumables,
          standard procurement or sample handling charges.
        </li>
      </ul>

      <h2>3. Cancellation after testing has begun</h2>
      <p>
        Once testing has started, the fees for tests already performed are not
        refundable, because the work cannot be reversed. Fees for tests not yet
        started may be refunded or adjusted. Please tell us in writing as soon
        as possible so we can stop any remaining work.
      </p>

      <h2>4. Retainers and compliance packs</h2>
      <ul>
        <li>
          Retainer and pack fees cover the scope agreed in writing for the
          period stated in your proposal.
        </li>
        <li>
          Unused tests or samples within a period are handled as described in
          your proposal; unless stated otherwise, they do not roll over.
        </li>
        <li>
          You may cancel a retainer for the next billing period by giving
          written notice as set out in your proposal. Fees for the current
          period are not refunded pro-rata once work has begun.
        </li>
      </ul>

      <h2>5. Rescheduling</h2>
      <p>
        If your sample or requirement changes, contact us as early as possible.
        We will reschedule testing where capacity allows, at no extra charge.
        Samples that arrive without proper labelling, in inadequate quantity or
        at the wrong temperature may need to be resubmitted; additional charges
        may apply.
      </p>

      <h2>6. Retests and disputes</h2>
      <p>
        If you believe a result is incorrect, tell us in writing within 7 days
        of receiving the report. We will review the records, sample condition
        and method. Where a retained portion of your sample is available and
        suitable, we may retest it under our retest policy. If we confirm an
        error on our part, the affected test is retested or credited at no cost.
        Disagreements about method, limit or interpretation are handled
        through technical discussion with our team.
      </p>

      <h2>7. Failed or rejected samples</h2>
      <p>
        Testing fees are for performing the agreed tests, not for a particular
        result. A &ldquo;fail&rdquo; or out-of-specification result does not
        qualify for a refund. If a sample cannot be tested due to its condition
        on arrival, we will tell you and discuss options, which may include
        resubmission at a reduced charge or a partial refund.
      </p>

      <h2>8. How refunds are processed</h2>
      <p>
        Approved refunds are made to the original payment method, usually
        within 7&ndash;10 business days of approval. Bank or payment gateway
        charges may be deducted where they are not reversible.
      </p>

      <h2>9. How to request a cancellation or refund</h2>
      <p>
        Email{" "}
        <a href={`mailto:${SITE.emails.general}`}>{SITE.emails.general}</a> with
        your quote or invoice number and what you would like to cancel or
        reschedule. For urgent matters, call{" "}
        <a href={SITE.phoneHref}>{SITE.phone}</a> during working hours.
      </p>
    </LegalPage>
  );
}
