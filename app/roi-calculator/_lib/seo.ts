import type { Metadata } from "next";
import { BASE_PATH, CONTACT_PHONE, LAST_UPDATED, OG_IMAGE_URL, PAGE_URL, REVIEWER, SITE_URL } from "./site";

const OG_TITLE = "Free ROI Calculator for Business Owners - Acquirely";
// Keyword first, brand last, under ~60 characters.
const TITLE = OG_TITLE;
// ~155 characters, second person, keyword in the first words.
const DESCRIPTION =
  "Free ROI calculator for business owners. Add your ad spend, sales salaries and office cost to see your real profit, ROI and cost per customer.";

export const pageMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  authors: [{ name: REVIEWER.name, url: REVIEWER.linkedin }],
  openGraph: {
    type: "website",
    siteName: "Acquirely",
    locale: "en_US",
    title: OG_TITLE,
    description:
      "Is your marketing really making money? Add ad spend, sales salaries and office cost to see your real profit and ROI in 1 minute. Free, no signup.",
    url: PAGE_URL,
    images: [
      {
        url: OG_IMAGE_URL,
        width: 1280,
        height: 720,
        alt: "ROI Calculator for Business Owners: profit, ROI and cost per customer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: OG_TITLE,
    description: "See your real profit and ROI after ads, sales salaries and office cost. Free, no signup.",
    images: [OG_IMAGE_URL],
  },
};

const ORG_ID = `${SITE_URL}/#organization`;
const REVIEWER_ID = `${PAGE_URL}#reviewer`;

/** One connected graph: who publishes the page, who checked it, where it sits, and what the tool does. */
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
      primaryImageOfPage: { "@type": "ImageObject", url: OG_IMAGE_URL, width: 1280, height: 720 },
      breadcrumb: { "@id": `${PAGE_URL}#breadcrumb` },
      mainEntity: { "@id": `${PAGE_URL}#app` },
      reviewedBy: { "@id": REVIEWER_ID },
      publisher: { "@id": ORG_ID },
      about: [
        { "@type": "Thing", name: "Return on investment" },
        { "@type": "Thing", name: "Customer acquisition cost" },
        { "@type": "Thing", name: "Lead generation" },
      ],
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Acquirely", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "ROI Calculator for Business Owners", item: PAGE_URL },
      ],
    },
    {
      "@type": "WebApplication",
      "@id": `${PAGE_URL}#app`,
      name: OG_TITLE,
      url: PAGE_URL,
      description:
        "Free ROI calculator for business owners. Calculates profit, ROI, cost per lead, cost per customer and break-even customers from Meta and Google Ads spend, sales salaries, office cost, price and recurring payments.",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      browserRequirements: "Requires JavaScript",
      isAccessibleForFree: true,
      inLanguage: "en-US",
      dateModified: LAST_UPDATED,
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      featureList: [
        "Meta Ads and Google Ads spend",
        "Sales team salaries",
        "In-house office cost",
        "One-time or recurring payments",
        "Profit, ROI and cost per customer",
        "Customers needed to break even",
      ],
      publisher: { "@id": ORG_ID },
    },
  ],
};
