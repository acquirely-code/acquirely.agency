import OnlineSchoolsLanding from "@/app/online-schools/OnlineSchoolsLanding";
import { onlineSchoolsMetadata } from "@/app/online-schools/metadata";
import "@/app/online-schools/online-schools.css";

export const metadata = onlineSchoolsMetadata;

// The homepage is the online schools page. The previous homepage is still in HomeLanding.tsx:
// to bring it back, render <HomeLanding /> here and drop the metadata export.
export default function HomePage() {
  return <OnlineSchoolsLanding />;
}
