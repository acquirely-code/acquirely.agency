"use client";

import { useState, type ReactNode } from "react";
import { BOOKING_URL, IMG } from "./shared";

function Bars({ title, rows }: { title: string; rows: [string, string, number][] }) {
  return (
    <div className="bars">
      <p>{title}</p>
      {rows.map(([label, value, width]) => (
        <div key={label} className="bar-row">
          <span>{label}</span>
          <div className="track">
            <div className="fill" style={{ width: `${width}%` }}>{value}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

type Case = {
  tab: [string, string];
  kind: string;
  title: string;
  stat: [string, string];
  visual: ReactNode;
  facts: [string, string, string];
  story: string;
  shot?: { src: string; alt: string; width: number; height: number; caption: string };
};

const CASES: Case[] = [
  {
    tab: ["5x qualified leads", "RSA, pilot training"],
    kind: "High-ticket training",
    title: "Same cost per lead. Five times more leads worth calling.",
    stat: ["5x", "more sales-qualified leads at the same spend"],
    visual: (
      <>
        <Bars title="Leads the sales team could work" rows={[["Before", "10%", 10], ["After", "50%", 50]]} />
        <Bars title="Cost per qualified lead (lower is better)" rows={[["Before", "$16", 100], ["After", "$3.20", 20]]} />
      </>
    ),
    facts: [
      "RSA (Right Source Aviation), a pilot training academy",
      "1 in 10 leads qualified, at $16 per qualified lead",
      "1 in 2 leads qualified, at $3.20 per qualified lead",
    ],
    story:
      "Pilot training costs $38K to $65K, and most leads were students who couldn't fund it. The sales team was flooded with calls that went nowhere. We rebuilt the targeting around who could actually enroll, using income-screened audiences and leaving out students in grades 9 and 10. Cost per lead stayed around $1.60, but the share of leads the team could work went from 10% to 50%.",
  },
  {
    tab: ["150+ paid seats", "Propel Curriculum"],
    kind: "Paid conference for school leaders",
    title: "150+ principals paid $215 each to attend a conference",
    stat: ["150+", "principals paid to attend, in 2 months"],
    visual: (
      <a className="video" href="https://www.youtube.com/watch?v=5zMJaC-6vKU">
        <img
          src={`${IMG}/propel-immersion-video.webp`}
          alt="Title frame of the Immersion 2024 highlights video, a PBL conference for school leaders"
          width={1280}
          height={720}
          loading="lazy"
          decoding="async"
        />
        <span>
          <svg aria-hidden="true" width="34" height="34" viewBox="0 0 40 40">
            <circle cx="20" cy="20" r="20" fill="#4F46E5" />
            <path d="M16 12v16l13-8z" fill="#fff" />
          </svg>
          Watch the conference highlights
        </span>
      </a>
    ),
    facts: [
      "Propel Curriculum, a project-based learning company with fewer than 10 full-time staff",
      "No sales force, and a goal of 100 paid seats in 60 days",
      "150+ registrations. $247K+ revenue on $3.2K of ad spend",
    ],
    story:
      "Instead of hiring salespeople, we proposed that Propel host Immersion, a 3-day residential conference in Delhi for school leaders. Principals are among the hardest audiences to reach on Meta, and asking them to pay is harder still. We tested new angles every week and scaled the winners. The result was 150+ paid seats at about $22 each, then $215K+ in curriculum orders. City Montessori School, Lucknow, the world's largest school, adopted the program.",
  },
  {
    tab: ["323 school leads", "IP Study, school books"],
    kind: "School books publisher",
    title: "Schools raised their hands before a rep ever visited",
    stat: ["323", "school leads in 30 days, at about $1.66 each"],
    visual: (
      <div className="swap">
        <p><b>Before:</b> reps visited schools cold.</p>
        <p><b>After:</b> reps visit schools that asked to meet.</p>
      </div>
    ),
    facts: [
      "IP Study, a school books publisher with a field sales force of 100+",
      "10,000 cold school visits a year, most of them wasted",
      "323 school leads in 30 days. About 40% lower cost per school won (projected)",
    ],
    story:
      "Most book samples never reached a decision-maker, while the company kept paying for travel, hotels and samples. We flipped the model. Meta ads find interested schools first, a product expert gives the demo, and reps visit only for scheduled meetings with principals and department heads. The projection for this year is 30% higher conversion and about 40% lower cost per school won.",
    shot: {
      src: "ads-manager-ip-study",
      alt: "Meta Ads Manager: 323 website leads at 154.56 rupees per lead",
      width: 1305,
      height: 154,
      caption: "Meta Ads Manager, September 23 to October 22, 2026. ₹154.56 is about $1.66.",
    },
  },
  {
    tab: ["84 paid leaders", "Agastya Foundation"],
    kind: "Paid event for a nonprofit",
    title: "School leaders paid up to $215 to travel to a remote campus",
    stat: ["84", "school leaders paid to attend"],
    visual: <Bars title="Cost per lead (lower is better)" rows={[["Before", "$8.63 to $9.71", 100], ["After", "$0.87", 9]]} />,
    facts: [
      "Agastya International Foundation, one of India's leading education nonprofits, reaching 40M+ children",
      "A cold ad account, a remote venue and a 100-seat target",
      "84 paid principals, owners and education leaders from across India",
    ],
    story:
      "Agastya's Education Leaders Conclave ran December 10 to 12, 2026 at its campus in Kuppam. That meant a premium ticket, a trip most attendees had never made, and an ad account with almost no history. We built on what worked for Propel and tested new angles every week. The first $2,150 of ad spend brought 40+ paid leaders, six weeks before the event. In the end, 84 paid leaders attended.",
    shot: {
      src: "ads-manager-agastya",
      alt: "Meta Ads Manager: 729 leads at 80.50 rupees, against 803 and 903 rupees in earlier campaigns",
      width: 1145,
      height: 230,
      caption: "Meta Ads Manager, September 23 to October 22, 2026. 729 leads at ₹80.50, about $0.87 each.",
    },
  },
];

const FACT_LABELS = ["Client", "Starting point", "Result"];

// One case is open at a time. With JavaScript off, the CSS shows all four.
export default function CaseStudies() {
  const [active, setActive] = useState(0);
  return (
    <div className="cases">
      <div className="case-tabs">
        {CASES.map((c, i) => (
          <button key={c.tab[1]} type="button" aria-pressed={i === active} onClick={() => setActive(i)}>
            <b>{c.tab[0]}</b>
            <span>{c.tab[1]}</span>
          </button>
        ))}
      </div>
      <div>
        {CASES.map((c, i) => (
          <article key={c.tab[1]} className="case" data-open={i === active}>
            <div className="case-top">
              <div>
                <p className="case-n">{c.stat[0]}</p>
                <p>{c.stat[1]}</p>
              </div>
              <div className="case-visual">{c.visual}</div>
            </div>
            <div className="case-body">
              <p className="kind">{c.kind}</p>
              <h3>{c.title}</h3>
              <dl>
                {c.facts.map((f, j) => (
                  <div key={FACT_LABELS[j]}>
                    <dt>{FACT_LABELS[j]}</dt>
                    <dd>{f}</dd>
                  </div>
                ))}
              </dl>
              <p>{c.story}</p>
              <p><a className="textlink" href={BOOKING_URL}>Book your free audit</a></p>
            </div>
            {c.shot && (
              <figure className="case-shot">
                <div className="scroller" tabIndex={0} role="group" aria-label="Meta Ads Manager screenshot">
                  <img src={`${IMG}/${c.shot.src}.webp`} alt={c.shot.alt} width={c.shot.width} height={c.shot.height} loading="lazy" decoding="async" />
                </div>
                <figcaption>{c.shot.caption}</figcaption>
              </figure>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}
