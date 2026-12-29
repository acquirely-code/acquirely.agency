import OnlineSchoolsLanding from "./OnlineSchoolsLanding";
import { onlineSchoolsMetadata } from "./metadata";
import "./online-schools.css";

export const metadata = onlineSchoolsMetadata;

export default function OnlineSchoolsPage() {
  return <OnlineSchoolsLanding />;
}
