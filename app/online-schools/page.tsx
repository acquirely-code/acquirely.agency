import type { Metadata } from "next";
import OnlineSchoolsLanding from "./OnlineSchoolsLanding";
import "./online-schools.css";

const title = "Enrollment ads for private online schools | Acquirely";
const description =
  "See how International Schooling grew from about 12,000 to 15,000+ students in one year, and get a free enrollment audit for your private online school.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/online-schools" },
  openGraph: {
    type: "website",
    url: "/online-schools",
    title,
    description,
    images: [{ url: "/opengraph-image.png", alt: "Acquirely" }],
  },
};

export default function OnlineSchoolsPage() {
  return <OnlineSchoolsLanding />;
}
