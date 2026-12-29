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
    tab: ["84 paid leaders", "Agastya Foundation"],
    kind: "Agastya International Foundation · Education nonprofit",
    title: "A remote campus. A premium ticket. 84 school leaders in one room.",
    stat: ["84", "school leaders paid to attend"],
    visual: <Chart {...AGASTYA_LEADS} />,
    story: [
      "Agastya had reached over 40 million children but wanted greater visibility among private schools.",
      "Together, we conceptualized the Education Leaders Conclave 2026. The challenge was convincing school leaders to pay up to $215, travel to a remote campus and spend three days away from school.",
      "Starting with an ad account with almost no history, we generated 1,542 leads and brought together 84 school leaders from across India.",
    ],
    full: AGASTYA,
  },
  {
    tab: ["5x qualified leads", "RSA, pilot training"],
    kind: "Right Source Aviation · Pilot training academy",
    title: "From 10% to 50% qualified leads. 80% lower cost per qualified lead.",
    stat: ["5x", "more sales-qualified leads at the same spend"],
    visual: (
      <>
        <Bars title="Leads the sales team could work" rows={[["Before", "10%", 10], ["After", "50%", 50]]} />
        <Bars title="Cost per qualified lead (lower is better)" rows={[["Before", "$16", 100], ["After", "$3.20", 20]]} />
      </>
    ),
    story: [
      "For a pilot training academy offering programs worth $38,000–$65,000, only 1 in 10 inquiries qualified. Many applicants couldn't afford the training or were years away from starting.",
      "We rebuilt the targeting, introduced screening criteria and tailored the ad messaging to applicants at different stages.",
      "The result? 1 in 2 inquiries qualified, while the cost per inquiry remained stable.",
    ],
    full: RSA,
  },
  {
    tab: ["125+ paid to come", "Propel Curriculum"],
    kind: "Propel Curriculum",
    title: "They asked for leads. We suggested a paid conference.",
    stat: ["125+", "paid to come. We promised 100."],
    visual: <PropelVideo />,
    story: [
      "In 2024, Propel Curriculum came to us for leads. They were a team of seven in Delhi doing deep work in project-based learning, but only a handful of local schools used their curriculum. They wanted to expand beyond Delhi.",
      "We asked who would follow up with the leads.",
      "They didn't have a sales team.",
      "So we suggested something else. Bring school principals to Delhi and let them experience the work for themselves.",
    ],
    full: PROPEL,
  },
  {
    tab: ["877 school inquiries", "IP Study Hub"],
    kind: "IP Study Hub · K–8 educational publisher",
    title: "10,000 school visits a year. Who actually saw the books?",
    stat: ["877", "school inquiries in under 12 weeks"],
    visual: (
      <div className="swap">
        <p><b>Before:</b> reps visited schools cold.</p>
        <p><b>After:</b> reps visit schools that asked to meet.</p>
      </div>
    ),
    story: [
      "With over 100 sales representatives, IP Study Hub was visiting thousands of schools every year. Yet most book samples never reached a decision-maker.",
      "We changed the order of things. Schools discovered the books online, experienced a product demo and scheduled a meeting before a representative visited.",
      "877 school inquiries in under 12 weeks. Five schools in the UAE also entered advanced curriculum adoption discussions.",
    ],
    full: IP_STUDY,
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
