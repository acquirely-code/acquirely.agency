"use client";

import { useState, type ReactNode } from "react";
import { AGASTYA, AGASTYA_LEADS, IP_STUDY, PROPEL, RSA, type Block, type ChartData, type Full, type Img } from "./caseFull";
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

function Chart({ title, bars, peak, note }: ChartData) {
  const max = Math.max(...bars.map(([, n]) => n));
  return (
    <figure className="chart">
      <p>{title}</p>
      <div className="chart-cols" data-few={bars.length < 6}>
        {bars.map(([label, n], i) => (
          <div key={label} data-peak={[peak].flat().includes(i)}>
            <b>{n.toLocaleString("en-US")}</b>
            <i aria-hidden="true" style={{ height: `${(n / max) * 170}px` }} />
            <span>{label}</span>
          </div>
        ))}
      </div>
      {note && <figcaption>{note}</figcaption>}
    </figure>
  );
}

// Wistia video of Propel's conference. The player loads only after a click, so it doesn't slow the page.
const PROPEL_VIDEO = "https://fast.wistia.net/embed/iframe/l92ehzkidg?autoPlay=true&playerColor=4F46E5";
const focusPlayer = (el: HTMLIFrameElement | null) => el?.focus();

function PropelVideo() {
  const [playing, setPlaying] = useState(false);
  if (playing) {
    return (
      <div className="video">
        <iframe ref={focusPlayer} src={PROPEL_VIDEO} title="Immersion 2024 conference highlights" allow="autoplay; fullscreen" allowFullScreen />
      </div>
    );
  }
  return (
    <a className="video" href={PROPEL_VIDEO} onClick={(e) => { e.preventDefault(); setPlaying(true); }}>
      <div>
        <img
          src={`${IMG}/propel-immersion-video.webp`}
          alt="Title frame of the Immersion 2024 highlights video, a PBL conference for school leaders"
          width={1280}
          height={720}
          loading="lazy"
          decoding="async"
        />
        <svg aria-hidden="true" width="68" height="68" viewBox="0 0 40 40">
          <circle cx="20" cy="20" r="20" fill="#4F46E5" />
          <path d="M16 12v16l13-8z" fill="#fff" />
        </svg>
      </div>
      <span>Watch the conference highlights</span>
    </a>
  );
}

type Case = {
  tab: [string, string];
  kind: string;
  title: string;
  stat: [string, string];
  visual: ReactNode;
  story: string[];
  full: Full; // the client PDF, opened with "Read more"
};

const CASES: Case[] = [
  {
    tab: ["5x qualified leads", "RSA, pilot training"],
    kind: "RSA (Right Source Aviation) · Pilot training",
    title: "Only 1 in 10 leads was worth a call. So we put the price on the ad.",
    stat: ["5x", "more sales-qualified leads at the same spend"],
    visual: (
      <>
        <Bars title="Leads the sales team could work" rows={[["Before", "10%", 10], ["After", "50%", 50]]} />
        <Bars title="Cost per qualified lead (lower is better)" rows={[["Before", "$16", 100], ["After", "$3.20", 20]]} />
      </>
    ),
    story: [
      "Lots of people dream of flying, so getting leads was easy. Then the sales team started calling. Some leads were still in ninth or tenth grade. Others had no way to fund training that starts at about $65,000.",
      "A cheap lead who can't enroll is still a wasted call. So we gave the wrong people reasons not to click. We focused on families with the income for it, left out grades 9 and 10, and printed the fee on the ad.",
      "RSA didn't need more leads. It needed fewer of the wrong ones.",
    ],
    full: RSA,
  },
  {
    tab: ["84 paid leaders", "Agastya Foundation"],
    kind: "Agastya International Foundation · Paid event for a nonprofit",
    title: "A remote campus. A premium ticket. How we brought 84 school leaders together.",
    stat: ["84", "school leaders paid to attend"],
    visual: <Chart {...AGASTYA_LEADS} />,
    story: [
      "Agastya, one of India's leading education nonprofits, wanted to be better known among private schools. So we helped shape a paid, three-day conclave on schools in the AI era, then took on filling the room.",
      "It wasn't an easy room to fill. Tickets cost up to $215. The campus was 75 miles from the nearest major city. The ad account had almost no history. We started with what had worked for Propel, then kept testing new angles.",
      "From December 10 to 12, 2026, 84 leaders from schools across India were in that room.",
      "Agastya wanted private schools to know its work. 84 of their leaders came to see it for themselves.",
    ],
    full: AGASTYA,
  },
  {
    tab: ["877 school inquiries", "IP Study Hub"],
    kind: "IP Study Hub · School book publisher",
    title: "10,000 school visits a year. What if the schools reached out first?",
    stat: ["877", "school inquiries in under 12 weeks"],
    visual: (
      <div className="swap">
        <p><b>Before:</b> reps visited schools cold.</p>
        <p><b>After:</b> reps visit schools that asked to meet.</p>
      </div>
    ),
    story: [
      "A sales rep could spend a whole day visiting schools, leave sample books at every stop, and come home without meeting a single person who chose the textbooks. IP Study Hub had more than 100 reps doing this.",
      "So we turned the process around. Ads introduce the books, and interested schools fill out a form. A product expert shows them the books online. A rep travels only once a principal or department head has booked a meeting. We project about 40% lower cost per school won.",
      "IP Study Hub didn't need more reps. It needed them in front of schools that had already asked.",
    ],
    full: IP_STUDY,
  },
  {
    tab: ["125+ paid to come", "Propel Curriculum"],
    kind: "Propel Curriculum · Paid conference for school leaders",
    title: "They had no sales team. So we brought school leaders to them.",
    stat: ["125+", "paid to come. We promised 100."],
    visual: <PropelVideo />,
    story: [
      "In 2024, Propel wanted leads. They were a team of seven in Delhi doing deep work in project-based learning. We asked who would follow up. There was no sales team.",
      "So we suggested a conference instead. In India, publishers usually sponsor these. We told Propel to charge for theirs, and committed to bringing 100 school leaders. More than 125 people paid to come, on about $3.2K of ad spend.",
      "It led to $215K+ in first-year business. City Montessori School in Lucknow, the world's largest by enrollment, went on to adopt the curriculum.",
      "Propel asked for leads. What they needed was a room full of the right people.",
    ],
    full: PROPEL,
  },
];

function Picture({ src, alt, width, height }: Img) {
  return <img src={`${IMG}/${src}.webp`} alt={alt} width={width} height={height} loading="lazy" decoding="async" />;
}

function Stats({ stats }: { stats: [string, string][] }) {
  return (
    <div className="full-stats" data-four={stats.length === 4}>
      {stats.map(([n, label]) => (
        <div key={label}><b>{n}</b>{label}</div>
      ))}
    </div>
  );
}

function FullBlock({ block }: { block: Block }) {
  switch (block.type) {
    case "text":
      return (
        <div className="full-shots">
          {block.heading && <h4 className="big">{block.heading}</h4>}
          <div className="full-text" data-columns={block.columns}>
            {block.items.map(([h, ps]) => (
              <section key={h}>
                <h4>{h}</h4>
                {ps.map((p) => <p key={p}>{p}</p>)}
              </section>
            ))}
          </div>
        </div>
      );
    case "split": {
      const list = block.list && (
        <ul>
          {block.list.map(([b, rest]) => <li key={b}><b>{b}</b> {rest}</li>)}
        </ul>
      );
      return (
        <div className="full-split" data-photo={!!block.photo}>
          {block.photo && (
            <figure>
              <Picture {...block.photo} />
              <figcaption>{block.photo.caption}</figcaption>
            </figure>
          )}
          <section>
            <h4 className="big">{block.heading}</h4>
            {block.text?.map((p) => <p key={p}>{p}</p>)}
            {block.photo && list}
          </section>
          {!block.photo && list}
        </div>
      );
    }
    case "dots":
      return (
        <div className="full-shots">
          <h4 className="big">{block.heading}</h4>
          <div className="full-dots">
            {block.groups.map(([title, filled, text]) => (
              <section key={title}>
                <h4>{title}</h4>
                <div aria-hidden="true">
                  {Array.from({ length: 100 }, (_, i) => <i key={i} data-on={i < filled} />)}
                </div>
                <p>{text}</p>
              </section>
            ))}
          </div>
          <p className="small">{block.note}</p>
        </div>
      );
    case "chart":
      return <Chart {...block.chart} />;
    case "stats":
      return (
        <div className="full-shots">
          <h4>{block.heading}</h4>
          <Stats stats={block.stats} />
        </div>
      );
    case "quotes":
      return (
        <div className="full-shots">
          <h4>{block.heading}</h4>
          <div className="full-quotes">
            {block.quotes.map(([quote, name, role]) => (
              <figure key={name}>
                <blockquote>“{quote}”</blockquote>
                <figcaption><b>{name}</b>, {role}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      );
    case "callout":
      return (
        <section className="full-ask">
          <h4>{block.title}</h4>
          {block.text && <p>{block.text}</p>}
        </section>
      );
    case "shots":
      return (
        <div className="full-shots">
          {block.heading && <h4>{block.heading}</h4>}
          {block.intro && <p>{block.intro}</p>}
          {block.shots.map((s) => (
            <figure key={s.src}>
              <figcaption><b>{s.title}</b> {s.caption}</figcaption>
              <div className="scroller" tabIndex={0} role="group" aria-label={`Meta Ads Manager screenshot, ${s.title} ${s.caption}`}>
                <Picture {...s} />
              </div>
            </figure>
          ))}
          {block.note && <p className="small">{block.note}</p>}
        </div>
      );
    case "photos":
      return (
        <div className="full-shots">
          {block.heading && <h4>{block.heading}</h4>}
          {block.intro && <p>{block.intro}</p>}
          <div className="photos" data-columns={block.columns}>
            {block.photos.map((p) => (
              <figure key={p.src}>
                <Picture {...p} />
                {p.caption && <figcaption>{p.caption}</figcaption>}
              </figure>
            ))}
          </div>
          {block.note && <p className="small">{block.note}</p>}
        </div>
      );
  }
}

function FullCase({ full }: { full: Full }) {
  return (
    <>
      {full.title && <h3>{full.title}</h3>}
      <Stats stats={full.stats} />
      {full.intro && <p className="full-intro">{full.intro}</p>}
      {full.blocks.map((b, i) => <FullBlock key={i} block={b} />)}
    </>
  );
}

// One case is open at a time. With JavaScript off, the CSS shows all four.
export default function CaseStudies() {
  const [active, setActive] = useState(0);
  const [more, setMore] = useState<number | null>(null);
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
              {/* The key resets the video when its case is closed, so it stops playing. */}
              <div key={String(i === active)} className="case-visual">{c.visual}</div>
            </div>
            <div className="case-body">
              <p className="kind">{c.kind}</p>
              <h3>{c.title}</h3>
              {c.story.map((p) => <p key={p}>{p}</p>)}
              <div className="case-links">
                <button type="button" className="more-btn" aria-expanded={more === i} aria-controls={`case-full-${i}`} onClick={() => setMore(more === i ? null : i)}>
                  {more === i ? "Read less" : "Read more"}
                </button>
                <a className="textlink" href={BOOKING_URL}>Book your free audit</a>
              </div>
            </div>
            <div id={`case-full-${i}`} className="case-full" data-open={more === i}>
              <FullCase full={c.full} />
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
