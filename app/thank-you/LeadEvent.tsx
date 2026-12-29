"use client";

import { useEffect } from "react";

const PIXEL_ID = "2259022531704760"; // same pixel as app/layout.tsx
const SENT_KEY = "acquirely-lead-sent";

type Fbq = (...args: unknown[]) => void;

// Sends one Meta "Lead" per browser tab session, so refreshing the page doesn't count twice.
export default function LeadEvent() {
  useEffect(() => {
    const send = () => {
      const { fbq } = window as unknown as { fbq?: Fbq };
      if (!fbq) return false;
      try {
        if (sessionStorage.getItem(SENT_KEY)) return true;
        sessionStorage.setItem(SENT_KEY, "1");
      } catch {
        // Storage is off: still send the lead.
      }
      fbq("trackSingle", PIXEL_ID, "Lead");
      return true;
    };
    if (send()) return;
    // The root layout may set up the pixel after this runs.
    const timer = window.setInterval(() => {
      if (send()) window.clearInterval(timer);
    }, 100);
    return () => window.clearInterval(timer);
  }, []);
  return null;
}
