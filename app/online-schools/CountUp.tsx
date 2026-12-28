"use client";

import { useEffect, useRef } from "react";

const DURATION = 1800;

// Counts from 0 up to the number in `value` (e.g. "3,547" or "+27%") the first time it scrolls into view.
// The real value is in the HTML, so it shows without JavaScript, to search engines and with reduced motion.
export default function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    const match = value.match(/[\d,]+/);
    if (!el || !match || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const digits = match[0];
    const target = Number(digits.replace(/,/g, ""));
    let frame = 0;
    const show = (n: number) => {
      el.textContent = value.replace(digits, n.toLocaleString("en-US"));
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        show(0); // reset as soon as the edge appears, start once it is properly in view
        if (entry.intersectionRatio < 0.4) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min(Math.max((now - start) / DURATION, 0), 1);
          show(Math.round(target * (1 - Math.pow(1 - t, 3))));
          if (t < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: [0, 0.4] },
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      el.textContent = value;
    };
  }, [value]);

  return <span ref={ref}>{value}</span>;
}
