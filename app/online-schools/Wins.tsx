"use client";

import { useRef, useState, type MouseEvent } from "react";
import { IMG } from "./shared";

export type Win = { src: string; width: number; height: number; alt: string; who: string; line: string };

// Client screenshots. A click opens the screenshot larger; without JavaScript the link opens the image file.
export default function Wins({ columns }: { columns: Win[][] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState<Win | null>(null);

  const show = (e: MouseEvent, win: Win) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return; // let people open it in a new tab
    e.preventDefault();
    setOpen(win);
    dialog.current?.showModal();
    dialog.current?.scrollTo(0, 0);
  };

  return (
    <>
      <div className="wins">
        {columns.map((col, i) => (
          <div key={i}>
            {col.map((w) => (
              <figure key={w.src} className="shot-card">
                <a className="shot-open" href={`${IMG}/${w.src}.webp`} aria-haspopup="dialog" onClick={(e) => show(e, w)}>
                  <img src={`${IMG}/${w.src}.webp`} alt={w.alt} width={w.width} height={w.height} loading="lazy" decoding="async" />
                  <span className="sr">Open larger</span>
                  <svg aria-hidden="true" width="36" height="36" viewBox="0 0 36 36" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="18" cy="18" r="18" fill="#4F46E5" stroke="none" />
                    <path d="M20 11h5v5M25 11l-6 6M16 25h-5v-5M11 25l6-6" />
                  </svg>
                </a>
                <figcaption><span>{w.who}</span>{w.line}</figcaption>
              </figure>
            ))}
          </div>
        ))}
      </div>
      <dialog
        ref={dialog}
        className="shot-view"
        aria-label={open ? `Screenshot: ${open.who}` : "Screenshot"}
        onClick={(e) => { if (!(e.target instanceof HTMLImageElement)) dialog.current?.close(); }}
      >
        <button type="button" aria-label="Close">
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round"><path d="M5 5l14 14M19 5L5 19" /></svg>
        </button>
        {open && <img src={`${IMG}/${open.src}.webp`} alt={open.alt} width={open.width} height={open.height} />}
      </dialog>
    </>
  );
}
