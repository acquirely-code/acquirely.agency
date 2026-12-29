"use client";

import { useEffect, useState } from "react";
import { IMG } from "./shared";

const US_NOTE =
  "A real ad we ran for International Schooling, from its US campaigns. Each family type got its own message.";

const FAMILIES = [
  { label: "Student-athletes", src: "ad-student-athletes", alt: "Ad: Accredited private online school for student-athletes", note: US_NOTE },
  { label: "Homeschool families", src: "ad-homeschool", alt: "Ad: Get the Florida curriculum for self-studies", note: US_NOTE },
  { label: "Gifted and advanced students", src: "ad-gifted-ap", alt: "Ad: Prepare for College Board AP courses", note: US_NOTE },
  { label: "Children struggling in traditional school", src: "ad-struggling", alt: "Ad: Is your child getting bullied at school?", note: US_NOTE },
  {
    label: "Families on the move",
    src: "ad-families-on-the-move",
    alt: "Ad: Online international school for digital nomads",
    note: "A real ad we ran for International Schooling. We targeted globally mobile families in the US too; this one is from the Spain campaign.",
  },
];

export default function FamilyPicker() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false); // while the mouse or keyboard focus is on it
  const [picked, setPicked] = useState(false); // after a click, the visitor's choice stays

  // Shows the next family every 5 seconds.
  useEffect(() => {
    if (paused || picked || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setTimeout(() => setActive((active + 1) % FAMILIES.length), 5000);
    return () => clearTimeout(timer);
  }, [active, paused, picked]);

  const pick = (i: number) => {
    setActive(i);
    setPicked(true);
  };

  return (
    <div className="picker">
      <p className="picker-q">Which family are you trying to reach?</p>
      <div
        className="picker-row"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
      >
        <div className="picker-btns">
          {FAMILIES.map((f, i) => (
            <button key={f.src} type="button" aria-pressed={i === active} onClick={() => pick(i)}>
              {f.label}
            </button>
          ))}
        </div>
        {/* All five ads are stacked and loaded up front, so switching is instant. */}
        <div className="deck">
          {FAMILIES.map((f, i) => (
            <img
              key={f.src}
              src={`${IMG}/${f.src}.webp`}
              alt={i === active ? f.alt : ""}
              aria-hidden={i !== active}
              data-open={i === active}
              width={800}
              height={800}
              decoding="async"
            />
          ))}
        </div>
      </div>
      {/* The notes share one spot, so the page doesn't move when a longer one shows. */}
      <div className="picker-notes">
        {[...new Set(FAMILIES.map((f) => f.note))].map((note) => (
          <p key={note} className="picker-note" data-open={note === FAMILIES[active]?.note}>{note}</p>
        ))}
      </div>
    </div>
  );
}
