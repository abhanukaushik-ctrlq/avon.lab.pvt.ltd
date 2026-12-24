import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import Icon from "@/components/Icon";
import CtaBand from "@/components/CtaBand";
import JsonLd from "@/components/JsonLd";
import { articleSchema, pageMetadata } from "@/lib/seo";
import { ARTICLES, getArticle } from "@/lib/articles";
import { SITE } from "@/lib/site";

export function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return { title: { absolute: "Guide not found | Avon Food Lab" } };
  return pageMetadata({
    title: article.seoTitle,
    description: article.seoDescription,
    path: `/resources/${article.slug}/`,
    type: "article",
    published: article.published,
  });
}

function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  const related = ARTICLES.filter((a) => a.slug !== article.slug)
    .sort((a, b) => Number(b.category === article.category) - Number(a.category === article.category))
    .slice(0, 3);

  return (
    <>
      <JsonLd data={articleSchema(article)} />

      <PageHero
        eyebrow={article.category}
        title={article.title}
        lead={article.summary}
        crumbs={[
          { name: "Resources", href: "/resources/" },
          { name: "Guide" },
        ]}
      >
        <p className="article-meta">
          <span>By Team Avon Food Lab</span>
          <span aria-hidden="true">·</span>
          <span>{formatDate(article.published)}</span>
          <span aria-hidden="true">·</span>
          <span>{article.readTime}</span>
        </p>
      </PageHero>

      <section className="section">
        <div className="container with-aside">
          <article className="content-col prose">
            <p className="prose__lead">{article.intro}</p>

            {article.sections.map((section) => (
              <section className="prose__section" key={section.heading}>
                <h2>{section.heading}</h2>
                {section.body.map((para) => (
                  <p key={para.slice(0, 40)}>{para}</p>
                ))}
              </section>
            ))}

            <div className="takeaways">
              <p className="eyebrow eyebrow--plain">Key takeaways</p>
              <ul className="check-list check-list--large">
                {article.takeaways.map((t) => (
                  <li key={t}>
                    <Icon name="check" width={17} height={17} />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>

            <p className="content-note">
              This guide is general information, not regulatory or legal advice.
              Talk to our team about your specific product before you decide
              what to test.
            </p>
          </article>

          <aside className="aside" aria-label="Talk to our team">
            <div className="aside-card aside-card--cta">
              <p className="eyebrow eyebrow--plain">Have a question?</p>
              <h2 className="aside-card__title">Talk to our lab team.</h2>
              <p className="aside-card__text">
                Tell us about your product and what you need to prove. We’ll
                confirm the scope, sample requirements, turnaround and price in
                writing — within 2 business hours (Mon–Sat).
              </p>
              <Link href="/quote/" className="btn btn--primary btn--block">
                Get a Quote <Icon name="arrow" width={16} height={16} />
              </Link>
              <div className="aside-card__contact">
                <a href={SITE.phoneHref}>
                  <Icon name="phone" width={16} height={16} /> {SITE.phone}
                </a>
                <a href={`mailto:${SITE.emails.general}`}>
                  <Icon name="mail" width={16} height={16} /> {SITE.emails.general}
                </a>
              </div>
            </div>

            <div className="aside-card aside-card--soft">
              <p className="aside-card__kicker">Related guides</p>
              <ul className="aside-links">
                {related.map((r) => (
                  <li key={r.slug}>
                    <Link href={`/resources/${r.slug}/`}>
                      {r.title} <Icon name="arrow" width={14} height={14} />
                    </Link>
                  </li>
                ))}
              </ul>
              <Link href="/resources/" className="text-link aside-card__all">
                All guides <Icon name="arrow" width={14} height={14} />
              </Link>
            </div>
          </aside>
        </div>
      </section>

      <CtaBand
        title="Want to know what your product needs?"
        text="Share your product and destination market — we’ll help you define the right test scope before you pay for anything extra."
      />
    </>
  );
}
