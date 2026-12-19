import type { Metadata } from "next";
import SiteHeader from "@/components/site-chrome/SiteHeader";
import SiteFooter from "@/components/site-chrome/SiteFooter";
import CreativesGallery from "./CreativesGallery";
import "./creatives.css";

// The acquirely.in creative portfolio (/creatives), with this site's header, footer and booking link.
const title = "Ad Creative Portfolio: Meta Ads We've Made | Acquirely";
const description =
  "Statics, UGC, motion and AI video ads we've made for D2C, ecommerce and lead-gen brands. Every creative is built to test a new idea on Meta.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/creatives" },
  openGraph: {
    type: "website",
    url: "/creatives",
    title,
    description,
    images: [{ url: "/opengraph-image.png", alt: "Acquirely ad creative portfolio" }],
  },
};

export default function CreativesPage() {
  return (
    <>
      <SiteHeader themed />
      <CreativesGallery />
      <SiteFooter themed />
    </>
  );
}
