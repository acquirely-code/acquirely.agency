import type { Metadata } from "next";
import { BASE_PATH, CONTACT_PHONE, LAST_UPDATED, OG_IMAGE_URL, PAGE_URL, REVIEWER, SITE_URL } from "./site";

const OG_TITLE = "Ecommerce Calculator: Profit, ROAS & Break-Even";
const TITLE = "Ecommerce Calculator - Profit, ROAS & Break-Even CPA";
const DESCRIPTION =
  "Free ecommerce calculator for Shopify, D2C and dropshipping stores. Find your real profit, margin, ROAS and break-even CPA after shipping, returns and fees.";

export const pageMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  openGraph: {
    type: "website",
    siteName: "Acquirely",
    locale: "en_US",
    title: OG_TITLE,
    description:
      "Find your real ecommerce profit, margin, ROAS, RTO cost and break-even CPA for COD and prepaid orders. Free, no signup.",
    url: PAGE_URL,
    images: [{ url: OG_IMAGE_URL, width: 1200, height: 630, alt: "Ecommerce calculator: profit, ROAS and break-even CPA" }],
  },
  twitter: {
    card: "summary_large_image",
    title: OG_TITLE,
    description: "Find your real ecommerce profit, margin, ROAS, RTO cost and break-even CPA. Free, no signup.",
    images: [OG_IMAGE_URL],
  },
};

const ORG_ID = `${SITE_URL}/#organization`;
const REVIEWER_ID = `${PAGE_URL}#reviewer`;

/** One connected graph: who publishes and reviewed the page, where it sits, and what the tool does. */
export const pageJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": ORG_ID,
      name: "Acquirely",
      url: `${SITE_URL}/`,
      telephone: CONTACT_PHONE.e164,
      logo: `${SITE_URL}${BASE_PATH}/assets/acquirely-logo.png`,
      address: { "@type": "PostalAddress", addressLocality: "Vancouver", addressRegion: "BC", addressCountry: "CA" },
    },
    {
      "@type": "Person",
      "@id": REVIEWER_ID,
      name: REVIEWER.name,
      jobTitle: REVIEWER.role,
      description: REVIEWER.bio,
      sameAs: [REVIEWER.linkedin],
      worksFor: { "@id": ORG_ID },
    },
    {
      "@type": "WebPage",
      "@id": `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: "en-US",
      dateModified: LAST_UPDATED,
      isPartOf: { "@type": "WebSite", "@id": `${SITE_URL}/#website`, url: `${SITE_URL}/`, name: "Acquirely", publisher: { "@id": ORG_ID } },
      primaryImageOfPage: { "@type": "ImageObject", url: OG_IMAGE_URL, width: 1200, height: 630 },
      breadcrumb: { "@id": `${PAGE_URL}#breadcrumb` },
      mainEntity: { "@id": `${PAGE_URL}#app` },
      reviewedBy: { "@id": REVIEWER_ID },
      publisher: { "@id": ORG_ID },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Acquirely", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "Ecommerce Calculator", item: PAGE_URL },
      ],
    },
    {
      "@type": "WebApplication",
      "@id": `${PAGE_URL}#app`,
      name: "Ecommerce Calculator",
      alternateName: ["Ecommerce Profit Calculator", "Dropshipping Profit Calculator"],
      url: PAGE_URL,
      description:
        "Free ecommerce calculator for net profit, net margin, ROAS, RTO costs, break-even CPA and break-even ROAS on COD and prepaid orders. Works for Shopify, D2C and dropshipping stores.",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      browserRequirements: "Requires JavaScript",
      isAccessibleForFree: true,
      inLanguage: "en-US",
      dateModified: LAST_UPDATED,
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      featureList: [
        "COD and prepaid order mix",
        "RTO and failed-delivery costs",
        "Net profit, net margin and ROI",
        "ROAS and break-even ROAS",
        "Break-even CPA and CPA headroom",
        "Shareable calculation links",
      ],
      publisher: { "@id": ORG_ID },
    },
  ],
};
