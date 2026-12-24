import type { Metadata } from "next";
import { SITE, abs } from "./site";
import type { Service, Faq } from "./services";
import type { Article } from "./articles";
import { SERVICES } from "./services";

type MetaInput = {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  type?: "website" | "article";
  published?: string;
};

export function pageMetadata({
  title,
  description,
  path,
  keywords,
  type = "website",
  published,
}: MetaInput): Metadata {
  const url = abs(path);
  const image = abs("/og-image.png");
  const base: Metadata = {
    title: { absolute: title },
    description,
    keywords,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE.brand,
      locale: "en_IN",
      type,
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: `${SITE.brand} — ${SITE.tagline}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
  if (type === "article") {
    base.openGraph = { ...(base.openGraph as object), type: "article", publishedTime: published };
  }
  return base;
}

const LOGO_URL = abs("/icon.svg");

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${abs("/")}#organization`,
    name: SITE.legalName,
    alternateName: SITE.brand,
    url: abs("/"),
    logo: LOGO_URL,
    image: abs("/og-image.png"),
    description:
      "NABL-accredited analytical testing laboratory in New Delhi for food, water, nutraceuticals, AYUSH, milk & dairy, cosmetics and shelf-life studies.",
    slogan: SITE.tagline,
    foundingDate: "2011-05-27",
    telephone: SITE.phone,
    email: SITE.emails.general,
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE.address.line1,
      addressLocality: SITE.address.city,
      addressRegion: SITE.address.region,
      postalCode: SITE.address.postalCode,
      addressCountry: SITE.address.country,
    },
    areaServed: [
      { "@type": "Country", name: "India" },
      { "@type": "AdministrativeArea", name: "Delhi NCR" },
    ],
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
        ],
        opens: "09:00",
        closes: "19:00",
      },
    ],
    identifier: [
      { "@type": "PropertyValue", propertyID: "CIN", value: SITE.cin },
      { "@type": "PropertyValue", propertyID: "GSTIN", value: SITE.gstin },
    ],
    sameAs: [SITE.google.mapsUrl],
    hasCredential: {
      "@type": "EducationalOccupationalCredential",
      credentialCategory: "Accreditation",
      name: `NABL accreditation — ${SITE.nabl.certification}`,
      identifier: SITE.nabl.certificateNumber,
      recognizedBy: {
        "@type": "Organization",
        name: "National Accreditation Board for Testing and Calibration Laboratories (NABL)",
        url: SITE.nabl.portalUrl,
      },
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Testing services",
      itemListElement: SERVICES.map((s) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: s.name,
          url: abs(`/services/${s.slug}/`),
        },
      })),
    },
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${abs("/")}#website`,
    url: abs("/"),
    name: SITE.brand,
    publisher: { "@id": `${abs("/")}#organization` },
    inLanguage: "en-IN",
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: abs(item.path),
    })),
  };
}

export function faqSchema(faqs: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function serviceSchema(service: Service) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${abs(`/services/${service.slug}/`)}#service`,
    name: service.name,
    serviceType: service.name,
    description: service.seoDescription,
    url: abs(`/services/${service.slug}/`),
    provider: { "@id": `${abs("/")}#organization` },
    areaServed: { "@type": "Country", name: "India" },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `${service.name} parameters`,
      itemListElement: service.tests.flatMap((group) =>
        group.items.map((item) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: `${group.group} — ${item}` },
        })),
      ),
    },
  };
}

export function articleSchema(article: Article) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.summary,
    datePublished: article.published,
    dateModified: article.published,
    mainEntityOfPage: abs(`/resources/${article.slug}/`),
    author: { "@type": "Organization", name: SITE.brand, url: abs("/about/") },
    publisher: {
      "@id": `${abs("/")}#organization`,
      "@type": "Organization",
      name: SITE.legalName,
      logo: { "@type": "ImageObject", url: LOGO_URL },
    },
    articleSection: article.category,
    inLanguage: "en-IN",
  };
}
