import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

// Public pages only. /thank-you is left out on purpose: each visit there counts as a lead.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, lastModified: new Date(), changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/privacy-policy`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.4 },
  ];
}
