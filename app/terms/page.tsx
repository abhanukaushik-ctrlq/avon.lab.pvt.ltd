import LegalPage from "@/components/LegalPage";
import { pageMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Terms of Service | Avon Food Lab",
  description:
    "The terms that apply when you use the Avon Food Lab website or engage our testing services.",
  path: "/terms/",
});

export default function TermsPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Terms of Service"
      updated="December 2026"
      lead="These terms apply to your use of this website and to testing services you request from Avon Food Lab."
    >
      <h2>1. About these terms</h2>
      <p>
        This website is operated by {SITE.legalName}. By using the website or
        submitting an enquiry, you agree to these terms. If you are enquiring on
        behalf of a company, you confirm that you are authorised to do so.
      </p>

      <h2>2. Information on this website</h2>
      <p>
        We aim to keep the information on this site accurate and useful. Content
        such as guides, articles and FAQs is general information for businesses
        and is not legal, regulatory or food-safety advice. We may update
        content, services and scope descriptions at any time.
      </p>

      <h2>3. Quotes and proposals</h2>
      <p>
        Information on this website, including our &ldquo;2 business hours&rdquo;
        response target, is an invitation to enquire and not a binding offer.
        The scope of testing, parameters, sample requirements, turnaround,
        pricing and any terms are set out in the written quote or proposal we
        send you. A contract for testing is formed only when you accept that
        written quote.
      </p>

      <h2>4. Test reports</h2>
      <ul>
        <li>
          Test reports reflect the results of the sample(s) you submit and the
          parameters agreed in writing.
        </li>
        <li>
          Results apply only to the sample received and tested. They are not a
          licence, approval, certification of your business or legal opinion.
        </li>
        <li>
          NABL accreditation applies only to the tests and parameters listed in
          our current certificate and scope annexure.
        </li>
        <li>
          Report sharing with your consultant, buyer or other third parties is
          done only when you ask us to.
        </li>
      </ul>

      <h2>5. Your responsibilities</h2>
      <ul>
        <li>
          Provide accurate sample descriptions, labelling and any required
          handling instructions.
        </li>
        <li>
          Ensure samples are taken, packed and transported safely and in line
          with the instructions we give you.
        </li>
        <li>
          Use reports fairly, without altering them or presenting them as
          something they are not.
        </li>
      </ul>

      <h2>6. Payments and cancellation</h2>
      <p>
        Payment terms are stated in your written quote. Cancellations,
        rescheduling and refunds are handled under our Refund &amp; Cancellation
        Policy.
      </p>

      <h2>7. Liability</h2>
      <p>
        To the extent permitted by law, our liability in connection with any
        testing engagement is limited to the fees paid for the specific test or
        service concerned. We are not liable for business decisions, losses or
        regulatory outcomes that rely on our reports, nor for indirect or
        consequential loss. Nothing in these terms limits liability that cannot
        be limited under applicable law.
      </p>

      <h2>8. Website availability and intellectual property</h2>
      <p>
        We try to keep the website available and error-free, but we do not
        guarantee uninterrupted access. The content, design and branding on this
        site belong to {SITE.legalName} unless stated otherwise and may not be
        copied for commercial use without permission.
      </p>

      <h2>9. Third-party links</h2>
      <p>
        The site links to third-party websites such as Google Maps and the NABL
        portal. We are not responsible for their content or practices.
      </p>

      <h2>10. Governing law</h2>
      <p>
        These terms are governed by the laws of India, and the courts at Delhi
        have jurisdiction over any dispute arising from them.
      </p>
    </LegalPage>
  );
}
