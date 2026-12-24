"use client";

import { useState } from "react";
import Link from "next/link";
import Icon from "./Icon";
import { ARTICLES, CATEGORIES } from "@/lib/articles";

export default function ArticlesGrid() {
  const [active, setActive] = useState<string>("All");

  const shown =
    active === "All"
      ? ARTICLES
      : ARTICLES.filter((a) => a.category === active);

  return (
    <>
      <div className="filter-row" role="tablist" aria-label="Filter guides by category">
        {CATEGORIES.map((cat) => {
          const count =
            cat === "All"
              ? ARTICLES.length
              : ARTICLES.filter((a) => a.category === cat).length;
          return (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={active === cat}
              className={`filter-chip${active === cat ? " is-active" : ""}`}
              onClick={() => setActive(cat)}
            >
              {cat}
              <span className="filter-chip__count">{count}</span>
            </button>
          );
        })}
      </div>

      <div className="article-grid">
        {shown.map((a, i) => (
          <article className="article-card" key={a.slug}>
            <div className="article-card__top">
              <span className="article-card__cat">{a.category}</span>
              <span className="article-card__num">{String(i + 1).padStart(2, "0")}</span>
            </div>
            <h3>
              <Link href={`/resources/${a.slug}/`}>{a.title}</Link>
            </h3>
            <p>{a.summary}</p>
            <div className="article-card__foot">
              <span>{a.readTime}</span>
              <Link href={`/resources/${a.slug}/`} className="text-link" aria-label={`Read: ${a.title}`}>
                Read guide <Icon name="arrow" width={15} height={15} />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
