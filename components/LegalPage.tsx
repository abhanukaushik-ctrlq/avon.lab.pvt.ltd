import type { ReactNode } from "react";
import Link from "next/link";
import PageHero from "./PageHero";
import { SITE } from "@/lib/site";

type Props = {
  eyebrow: string;
  title: string;
  updated: string;
  lead?: string;
  children: ReactNode;
};

export default function LegalPage({ eyebrow, title, updated, lead, children }: Props) {
  return (
    <>
      <PageHero
        eyebrow={eyebrow}
        title={title}
        lead={lead}
        crumbs={[{ name: title.replace(/<[^>]+>/g, "") }]}
      />
      <section className="section">
        <div className="container legal">
          <p className="legal__updated">Last updated: {updated}</p>
          <div className="legal__body prose">
            {children}
            <div className="legal__contact">
              <h2>Questions about this page?</h2>
              <p>
                Write to us at{" "}
                <a href={`mailto:${SITE.emails.general}`} className="inline-link">
                  {SITE.emails.general}
                </a>{" "}
                or call{" "}
                <a href={SITE.phoneHref} className="inline-link">
                  {SITE.phone}
                </a>
                . Registered office: {SITE.address.full}. CIN {SITE.cin}. GSTIN{" "}
                {SITE.gstin}. See also our{" "}
                <Link href="/contact/" className="inline-link">
                  Contact page
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
