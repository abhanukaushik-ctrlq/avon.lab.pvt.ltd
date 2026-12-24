export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  "https://abhanukaushik-ctrlq.github.io/avon.lab.pvt.ltd"
).replace(/\/$/, "");

// Set NEXT_PUBLIC_GA_ID=off to build the site without analytics at all.
const rawGaId = (process.env.NEXT_PUBLIC_GA_ID || "G-6L3XG4ZRCS").trim();

export const SITE = {
  brand: "Avon Food Lab",
  legalName: "Avon Food Lab Private Limited",
  tagline: "Testing you can build on.",
  descriptor: "NABL-accredited testing laboratory",
  cin: "U24100DL2011PTC219942",
  gstin: "07AAJCA5637P1Z3",
  incorporated: "27 May 2011",
  roc: "ROC Delhi",
  address: {
    line1: "C-35/23, Lawrence Road Industrial Area",
    city: "New Delhi",
    region: "Delhi",
    postalCode: "110035",
    country: "IN",
    full: "C-35/23, Lawrence Road Industrial Area, New Delhi, Delhi 110035, India",
  },
  phone: "+91-11-45202222",
  phoneHref: "tel:+911145202222",
  whatsappNumber:
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "911145202222",
  emails: {
    general: "info@avonfoodlab.com",
    business: "marketing@avonfoodlab.com",
  },
  hours: "Mon–Sat, 9:00 AM–7:00 PM",
  google: {
    rating: "4.0",
    reviews: 125,
    asOf: "December 2026",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Avon+Food+Lab+Private+Limited+C-35%2F23+Lawrence+Road+Industrial+Area+New+Delhi+110035",
  },
  nabl: {
    certification: "ISO/IEC 17025:2017",
    certificateNumber: "TC-11151",
    portalUrl: "https://www.nabl-india.org/",
  },
  gaId: rawGaId.toLowerCase() === "off" ? "" : rawGaId,
  formEndpoint: process.env.NEXT_PUBLIC_FORM_ENDPOINT || "",
} as const;

export function abs(path: string): string {
  if (path === "/" || path === "") return `${SITE_URL}/`;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

export function whatsappHref(message: string): string {
  return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const DEFAULT_WA_MESSAGE =
  "Hi Avon Food Lab, I'd like a quote for testing. Product: ___ | Tests needed: ___ | City: ___";

export const NAV_LINKS = [
  { label: "Services", href: "/services/" },
  { label: "Compliance Packs", href: "/compliance-packs/" },
  { label: "Accreditations", href: "/accreditations/" },
  { label: "About", href: "/about/" },
  { label: "Resources", href: "/resources/" },
  { label: "Contact", href: "/contact/" },
] as const;

export const FOOTER_SERVICES = [
  { label: "Food Testing", href: "/services/food-testing/" },
  { label: "Water Testing", href: "/services/water-testing/" },
  { label: "Nutraceutical & AYUSH Testing", href: "/services/nutraceutical-testing/" },
  { label: "Milk & Dairy Testing", href: "/services/milk-dairy-testing/" },
  { label: "Cosmetics & Herbal Testing", href: "/services/cosmetics-herbal-testing/" },
  { label: "Shelf-Life Studies", href: "/services/shelf-life-studies/" },
  { label: "Export & Regulatory Testing", href: "/services/export-testing/" },
  { label: "Training & Technical Support", href: "/services/training-support/" },
] as const;

export const FOOTER_COMPANY = [
  { label: "About Avon Food Lab", href: "/about/" },
  { label: "Accreditations & Scope", href: "/accreditations/" },
  { label: "Compliance Packs", href: "/compliance-packs/" },
  { label: "Partners & Consultants", href: "/partners/" },
  { label: "Refer a Business", href: "/referral/" },
  { label: "Resources", href: "/resources/" },
  { label: "FAQ", href: "/resources/faq/" },
  { label: "Contact", href: "/contact/" },
] as const;

export const FOOTER_LEGAL = [
  { label: "Privacy Policy", href: "/privacy-policy/" },
  { label: "Terms of Service", href: "/terms/" },
  { label: "Refund & Cancellation", href: "/refund-cancellation/" },
  { label: "Disclaimer", href: "/disclaimer/" },
  { label: "Sitemap", href: "/sitemap.xml" },
] as const;
