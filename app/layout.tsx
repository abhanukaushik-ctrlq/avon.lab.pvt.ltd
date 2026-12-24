import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileBar from "@/components/MobileBar";
import CookieConsent from "@/components/CookieConsent";
import JsonLd from "@/components/JsonLd";
import { BASE_PATH, SITE, SITE_URL } from "@/lib/site";
import { organizationSchema, websiteSchema } from "@/lib/seo";

const fraunces = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(`${SITE_URL}/`),
  title: {
    default: "Avon Food Lab | NABL-Accredited Testing Lab in Delhi",
    template: "%s",
  },
  description:
    "NABL-accredited lab in Delhi for food, water, nutraceutical, AYUSH & cosmetic testing. Clear reports, dependable TAT. Get a quote in 2 business hours.",
  applicationName: SITE.brand,
  authors: [{ name: SITE.legalName }],
  creator: SITE.legalName,
  publisher: SITE.legalName,
  manifest: `${BASE_PATH}/site.webmanifest`,
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  formatDetection: { telephone: true, email: true, address: true },
  other: {
    "business:contact_data:street_address": SITE.address.line1,
    "business:contact_data:locality": SITE.address.city,
    "business:contact_data:region": SITE.address.region,
    "business:contact_data:postal_code": SITE.address.postalCode,
    "business:contact_data:country_name": "India",
    "business:contact_data:phone_number": SITE.phone,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0f3d33",
};

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en-IN" className={`${fraunces.variable} ${inter.variable}`}>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <MobileBar />
        <CookieConsent />
        <JsonLd data={[organizationSchema(), websiteSchema()]} />
      </body>
    </html>
  );
}
