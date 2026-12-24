import type { MetadataRoute } from "next";
import { SERVICES } from "@/lib/services";
import { ARTICLES } from "@/lib/articles";
import { abs } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date("2026-12-01T00:00:00.000Z");

  const staticPages: { path: string; priority: number; freq: "weekly" | "monthly" | "yearly" }[] = [
    { path: "/", priority: 1.0, freq: "weekly" },
    { path: "/services/", priority: 0.9, freq: "monthly" },
    { path: "/compliance-packs/", priority: 0.9, freq: "monthly" },
    { path: "/quote/", priority: 0.9, freq: "monthly" },
    { path: "/accreditations/", priority: 0.8, freq: "monthly" },
    { path: "/resources/", priority: 0.8, freq: "weekly" },
    { path: "/resources/faq/", priority: 0.7, freq: "monthly" },
    { path: "/resources/sample-submission-checklist/", priority: 0.6, freq: "monthly" },
    { path: "/about/", priority: 0.7, freq: "yearly" },
    { path: "/contact/", priority: 0.8, freq: "yearly" },
    { path: "/partners/", priority: 0.6, freq: "monthly" },
    { path: "/referral/", priority: 0.5, freq: "monthly" },
    { path: "/privacy-policy/", priority: 0.2, freq: "yearly" },
    { path: "/terms/", priority: 0.2, freq: "yearly" },
    { path: "/refund-cancellation/", priority: 0.2, freq: "yearly" },
    { path: "/disclaimer/", priority: 0.2, freq: "yearly" },
  ];

  return [
    ...staticPages.map((p) => ({
      url: abs(p.path),
      lastModified: now,
      changeFrequency: p.freq,
      priority: p.priority,
    })),
    ...SERVICES.map((s) => ({
      url: abs(`/services/${s.slug}/`),
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...ARTICLES.map((a) => ({
      url: abs(`/resources/${a.slug}/`),
      lastModified: new Date(`${a.published}T00:00:00.000Z`),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
