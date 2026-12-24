import LegalPage from "@/components/LegalPage";
import { pageMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Disclaimer | Avon Food Lab",
  description:
    "Important information about the scope of test reports, accreditation, website content and illustrative examples on the Avon Food Lab website.",
  path: "/disclaimer/",
});

export default function DisclaimerPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Disclaimer"
      updated="December 2026"
      lead="Please read this page to understand what our reports, accreditations and website content do and do not represent."
    >
      <h2>1. General information only</h2>
      <p>
        The content on this website — including guides, articles, FAQs, service
        descriptions and checklists — is provided for general information. It is
        not legal, regulatory, food-safety or labelling advice, and it should
        not be relied on as a substitute for advice from a qualified
        professional who knows your business and product.
      </p>

      <h2>2. Test reports</h2>
      <p>
        A test report issued by {SITE.legalName} reflects the results of the
        specific sample(s) received and tested against the parameters, methods
        and specifications agreed in writing. It is not:
      </p>
      <ul>
        <li>a licence, registration or approval from FSSAI or any authority;</li>
        <li>a certification of your business, process or quality system;</li>
        <li>
          a guarantee that other batches or samples of the same product will
          give the same results; or
        </li>
        <li>a legal opinion or a waiver of any regulatory requirement.</li>
      </ul>
      <p>
        Requirements vary by product category, formulation and destination
        market. Confirm them with your food safety professional, consultant or
        the relevant authority.
      </p>

      <h2>3. Accreditations and scope</h2>
      <p>
        NABL accreditation applies to the tests and parameters listed in our
        current certificate and scope annexure. Parameters mentioned on this
        website describe the testing we offer and are not a claim that every
        test is within the accredited scope. Please ask us to confirm the scope
        status of any specific test before you rely on it for an accredited
        report. Certificate numbers and recognitions are as per official
        records; ask us for the current proof copy for your file.
      </p>

      <h2>4. Illustrative examples</h2>
      <p>
        The report preview shown on the home page and any sample checklists are
        illustrative examples only. They do not represent an actual client
        sample, product or result. Actual parameters, methods, formats and
        specifications depend on the scope you request.
      </p>

      <h2>5. Third-party information</h2>
      <p>
        Ratings, reviews and maps shown or linked on this site are published by
        Google and its users. We quote them with the date they were recorded.
        Corporate details such as CIN, registration and directors are based on
        public company records and may change. Third-party links are provided
        for convenience and do not imply endorsement.
      </p>

      <h2>6. Limitation of liability</h2>
      <p>
        While we make reasonable efforts to keep website content accurate and
        current, we make no warranties about completeness or suitability for a
        particular purpose. To the extent permitted by law, we are not liable
        for any loss arising from reliance on website content. Our liability for
        testing services is governed by our Terms of Service and the written
        quote for the engagement.
      </p>

      <h2>7. Contact</h2>
      <p>
        If something on this website looks inaccurate or you need clarification,
        please contact us at{" "}
        <a href={`mailto:${SITE.emails.general}`}>{SITE.emails.general}</a> or{" "}
        <a href={SITE.phoneHref}>{SITE.phone}</a>.
      </p>
    </LegalPage>
  );
}
