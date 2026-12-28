"use client";

import { useEffect } from "react";

// Pushes one audit_click event to Google Tag Manager for every booking link on the page.
export default function AuditTracking() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.('.os a[href*="booknow.acquirely.in"]');
      if (!link) return;
      const position = link.closest<HTMLElement>("[data-position]")?.dataset.position ?? "page";
      const w = window as unknown as { dataLayer?: unknown[] };
      (w.dataLayer = w.dataLayer || []).push({ event: "audit_click", page: "online-schools", position });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  return null;
}
