import LegalPage from "@/components/LegalPage";
import { pageMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Privacy Policy | Avon Food Lab",
  description:
    "How Avon Food Lab collects, uses and protects the personal and business information you share through this website.",
  path: "/privacy-policy/",
});

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Privacy Policy"
      updated="December 2026"
      lead="This policy explains what information we collect through this website, how we use it, and the choices you have."
    >
      <h2>1. Who we are</h2>
      <p>
        This website is operated by {SITE.legalName} (&ldquo;Avon Food Lab&rdquo;,
        &ldquo;we&rdquo;, &ldquo;us&rdquo;), an analytical testing laboratory
        with its registered office at {SITE.address.full}.
      </p>

      <h2>2. Information you give us</h2>
      <p>
        When you submit a quote request, contact form, partner enquiry or
        referral, you share details such as your name, company name, phone
        number, email address, product description and test requirements. You
        may also share information when you call, email or message us on
        WhatsApp.
      </p>

      <h2>3. Information collected automatically</h2>
      <p>
        If you accept analytics cookies, we use Google Analytics 4 to collect
        aggregated usage information such as pages viewed, approximate region
        and device type. We use this to understand how the site is used and to
        improve it. If you decline, analytics are not loaded.
      </p>
      <p>
        Our hosting provider may also keep standard server logs (for example IP
        address, browser type and time of request) to operate the site
        securely.
      </p>

      <h2>4. How we use your information</h2>
      <ul>
        <li>To respond to your enquiry and prepare quotes or proposals.</li>
        <li>To provide testing services and share reports you have requested.</li>
        <li>To coordinate sample pickup, testing and follow-up questions.</li>
        <li>To keep business records required by law and accounting rules.</li>
        <li>To operate, secure and improve this website.</li>
      </ul>
      <p>
        We do not sell your personal information. We use your details only for
        the purposes above and for any purpose you specifically agree to.
      </p>

      <h2>5. Form submissions and third-party services</h2>
      <p>
        When the website form is not connected to a form-handling service, it
        prepares an email or WhatsApp message in your own app so that you can
        review and send it yourself. In that case, your details are transmitted
        by your email provider or WhatsApp, not stored on this website.
      </p>
      <p>
        Where enabled, the site uses Google Analytics 4 and Google Maps embeds.
        These services are operated by Google and are subject to Google&rsquo;s
        privacy policy.
      </p>

      <h2>6. Confidentiality of samples and test results</h2>
      <p>
        Samples, product information, formulations and test results you share
        with us for testing are treated as confidential. We do not publish or
        share them with third parties except where you ask us to (for example,
        copying your consultant or buyer) or where we are required by law.
      </p>

      <h2>7. How long we keep information</h2>
      <p>
        We keep enquiry and quotation records for as long as needed to respond
        and for legitimate business record-keeping. Testing records are kept in
        line with our laboratory procedures and applicable legal requirements.
        Analytics data is retained according to Google Analytics settings.
      </p>

      <h2>8. Security</h2>
      <p>
        We take reasonable technical and organisational steps to protect the
        information you share with us. No method of transmission over the
        internet is completely secure, so please avoid sending highly sensitive
        information (such as bank details or identification documents) through
        website forms.
      </p>

      <h2>9. Your choices and rights</h2>
      <p>
        You can ask us what personal information we hold about you, request a
        correction, or ask us to stop sending non-essential communications. To
        make a request, email{" "}
        <a href={`mailto:${SITE.emails.general}`}>{SITE.emails.general}</a>. You
        can also clear or block cookies in your browser settings at any time.
      </p>

      <h2>10. Changes to this policy</h2>
      <p>
        We may update this policy from time to time. The &ldquo;last
        updated&rdquo; date at the top of this page shows when it was last
        revised.
      </p>
    </LegalPage>
  );
}
