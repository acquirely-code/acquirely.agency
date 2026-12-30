import type { Metadata } from "next";

const title = "Enrollment ads for private online schools | Acquirely";
const description =
  "See how International Schooling grew from about 12,000 to 15,000+ students in one year, and get a free enrollment audit for your private online school.";

// The landing page is served at /. /online-schools redirects there (next.config.js).
export const onlineSchoolsMetadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    title,
    description,
    // Bump ?v= when the image changes, so link previews do not reuse the cached one.
    images: [{ url: "/opengraph-image.png?v=2", width: 1200, height: 630, alt: "12,000 to 15,000+ students in one year. Enrollment ads for private online schools, by Acquirely." }],
  },
};
