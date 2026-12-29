import { ecomBody as openSans, ecomDisplay as montserrat } from "@/lib/fonts";
import AuditTracking from "./AuditTracking";
import Calculator from "./Calculator";
import CaseStudies from "./CaseStudies";
import CountUp from "./CountUp";
import FamilyPicker from "./FamilyPicker";
import VideoSlot from "./VideoSlot";
import { BookButton, IMG } from "./shared";

const NAV = [
  ["#results", "Results"],
  ["#changed", "What we changed"],
  ["#cases", "Case studies"],
  ["#team", "Team"],
  ["#faq", "FAQ"],
];

const RESULTS: [string, string][] = [
  ["3,547", "new enrollments in 2026"],
  ["+27%", "US students, from 2,440 to 3,110"],
  ["+80%", "qualified leads, at a stable cost per qualified lead"],
  ["+25%", "show rate on admissions consultations"],
];

const CHANGES = [
  {
    src: "ad-adhd-us",
    alt: "International Schooling ad: Private online school for students with ADHD",
    title: "US: a school that fits the child",
    lead: "We split parents by motivation.",
    text: "Each type of family got its own message and its own ads.",
  },
  {
    src: "ad-brazil",
    alt: "International Schooling ad: Earn an American high school diploma from Brazil",
    title: "Brazil: a US diploma from home",
    lead: "We split the world by market.",
    text: "Regions were grouped by potential, language and why families choose online school.",
  },
  {
    src: "ad-spain",
    alt: "International Schooling ad: Prepare for global universities, study from anywhere in Spain",
    title: "Spain: school that isn't tied to a place",
    lead: "We matched the message to the place.",
    text: "Here the ad leads with the freedom to study from anywhere.",
  },
];

type Win = { src: string; width: number; height: number; alt: string; who: string; line: string };

// The homepage "Wall of wins", grouped into three columns of similar height.
const WINS: Win[][] = [
  [
    { src: "whatsapp-payal", width: 738, height: 1440, alt: "WhatsApp from Payal at Patoola: fewer cancellations, more prepaid orders, higher AOV and stable ROAS after a month with Acquirely", who: "Payal · Patoola", line: '"The results have been really encouraging!"' },
    { src: "whatsapp-creste", width: 480, height: 347, alt: "WhatsApp: Creste team says the Dussehra kits are almost sold out and asks to pause the ads", who: "Creste Kids", line: "Almost sold out before Dussehra, an Indian festival. The client asked us to pause." },
  ],
  [
    { src: "whatsapp-karthik", width: 480, height: 351, alt: "WhatsApp testimonial from Karthik recommending Kunal and the Acquirely team", who: "Karthik · founder, Old School Station", line: '"Consistent results at scale. Highly recommend"' },
    { src: "win-kenzai", width: 480, height: 447, alt: "Meta Ads app: Kenzai Puzzles prospecting campaign with 954 website purchases", who: "TacTow · formerly Kenzai Puzzles", line: "954 purchases from one prospecting campaign." },
    { src: "win-patoola", width: 480, height: 469, alt: "Meta Ads app: Patoola prospecting campaign with 48 website purchases", who: "Patoola", line: "48 purchases from a single prospecting campaign." },
  ],
  [
    { src: "win-tactow-ad-sets", width: 480, height: 658, alt: "Meta Ads app: TacTow ad sets. Broad Pack 2 with 105 purchases, Winner Creatives with 35", who: "TacTow · ad sets", line: "Every weekly creative Pack tracked to purchases, not clicks." },
    { src: "win-gharaana", width: 480, height: 634, alt: "Meta Ads app: Gharaana prospecting and retargeting campaigns, both active", who: "Gharaana", line: "High-ticket furniture, sold through prospecting and retargeting." },
  ],
];

// Wide dashboard shots get a full row each so the numbers stay readable.
const WIDE_WINS: Win[] = [
  { src: "win-tactow", width: 1000, height: 219, alt: "TacTow Meta Ads Manager: 768 website purchases, about $24.4K purchase value, 3.83 ROAS, last 30 days", who: "TacTow · Ads Manager", line: "768 purchases at 3.83 ROAS in 30 days." },
  { src: "win-gharaana-shopify", width: 900, height: 92, alt: "Gharaana Shopify: about $11.4K total sales in the last 7 days, up 28%; sessions up 52%; orders up 30%", who: "Gharaana · Shopify", line: "$11.4K in a week, up 28%." },
];

function WinCaption({ who, line }: Win) {
  return <figcaption><span>{who}</span>{line}</figcaption>;
}

const AUDIT = [
  ["New or warm?", "How much of your spend goes to families who already know you."],
  ["Which families?", "Who your ads speak to today, and who they miss."],
  ["Where do leads leak?", "Your ads, forms and the step from inquiry to consultation."],
  ["Where next?", "The states, countries and family types we'd test first."],
];

// Ads in each weekly Pack; the number is the position of the winning (yellow) bar.
function FlowArrow({ up = false }: { up?: boolean }) {
  return (
    <svg className="flow" aria-hidden="true" width="16" height="28" viewBox="0 0 16 28" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
      <path d={up ? "M8 28V2M2 8l6-6 6 6" : "M8 0v26M2 20l6 6 6-6"} />
    </svg>
  );
}

const PACKS = [
  { ads: 3, win: 1 },
  { ads: 5, win: 3 },
  { ads: 2, win: 0 },
  { ads: 4, win: 2 },
];

const SERVICES: { title: string; text: string; icon: string; items: string[] }[] = [
  {
    title: "Attract",
    text: "Reach families who don't know your school yet, with a message that fits their reason for switching.",
    icon: "M3 11v2a1 1 0 0 0 1 1h3l9 5V5L7 10H4a1 1 0 0 0-1 1zM20 9a4 4 0 0 1 0 6",
    items: ["Meta Ads", "Google Ads", "Social Media", "Search Visibility · SEO + AEO"],
  },
  {
    title: "Convert",
    text: "Turn clicks into booked consultations. We fix pages, forms and tracking before we scale spend.",
    icon: "M3 4h18l-7 8.500V19l-4 2v-8.500z",
    items: ["Website Design & Development", "Landing Pages", "Conversion Rate Optimization", "Tracking & Attribution"],
  },
  {
    title: "Compound",
    text: "Every month builds on the last. Your admissions team's feedback decides what we scale.",
    icon: "M3 17l6-6 4 4 8-8M15 7h6v6",
    items: ["Weekly Lead-Quality Review", "Creative Strategy & Testing", "Retargeting", "Live Reporting"],
  },
];

const STEPS = [
  ["A1", "Foundation Structure", "New and warm families get separate budgets. Form questions screen out poor fits."],
  ["A2", "Creative Framework", "You get a new Pack of ads every week, each built around one family's reason to choose you."],
  ["A3", "Lead-Quality Analysis", "We move budget to the ads bringing families your team qualifies. That shapes next week's A1 and A2."],
];

const DAYS = [
  ["Before launch", "Account access, tracking checks and your first pack of ads."],
  ["Weeks 2 to 4", "Lead volume usually starts to move."],
  ["Weeks 3 to 6", "The first winning ads usually show up."],
  ["Days 60 to 90", "Your team's feedback has had time to work, so you can judge lead quality fairly."],
];

const FAQ = [
  ["Did your ads bring in all 3,547 enrollments?", "Not all of them. Most of the inquiries came from ads, and some came from referrals and other sources. On the ads side, qualified leads rose 80% at a stable cost per qualified lead, while the average budget grew 80%."],
  ["Our budget is much smaller. Will this still work?", "The first step is always to align on your vision, what makes your school different and who you want to reach. We build and optimize the campaign from there. If your budget is too small for our fee to make sense, we'll say so on the call."],
  ["Do we have to advertise outside the US?", "No. You can stay in the US, or add another country when you're ready."],
  ["Where is your team?", "Vancouver, Canada and New Delhi, India. You'll deal with a founder and the specialists running your account."],
  ["We already have an agency. Do we have to switch everything?", "No. We can start with one channel, so you can compare results before you move anything else."],
  ["Do you enroll the students too?", "No. We bring you families who fit, and your admissions team enrolls them. That's why we ask which leads enrolled."],
  ["Who owns the ad accounts?", "You do. Your accounts, your pixel, your data, your site."],
];

function Tick() {
  return (
    <svg className="mark" aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  );
}

function Cross() {
  return (
    <svg className="mark" aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round">
      <path d="M7 7l10 10M17 7L7 17" />
    </svg>
  );
}

// Private online schools landing page. It has its own header and footer so visitors stay on the page.
export default function OnlineSchoolsLanding() {
  return (
    <div className={`os ${montserrat.variable} ${openSans.variable}`}>
      <AuditTracking />

      <header className="hd" data-position="header">
        <div className="wrap">
          <img src={`${IMG}/logo-acquirely.webp`} alt="Acquirely, the science behind scale" width={480} height={156} decoding="async" />
          <nav aria-label="Page sections">
            {NAV.map(([href, label]) => (
              <a key={href} href={href}>{label}</a>
            ))}
          </nav>
          <BookButton className="nav-btn" />
        </div>
      </header>

      <main>
        <section className="hero" data-position="hero">
          <div className="wrap hero-grid">
            <div className="hero-text">
              <p className="hero-for">For US private online schools</p>
              <h1>12,000 to <span className="grad">15,000+ students</span> in one year. <span className="ask">Is your online school next?</span></h1>
              <p className="hero-lead">That's International Schooling, an accredited American online school. We run its ads. Now we're helping <b>private online schools in the US</b> reach new families on Facebook, Instagram and Google.</p>
              <div className="hero-cta">
                <BookButton />
                <a className="plain" href="#results">See the results</a>
              </div>
              <p className="spots">We're opening 3 US onboarding spots in January 2027.</p>
            </div>
            <FamilyPicker />
          </div>
        </section>

        <VideoSlot />

        <section id="results" className="results">
          <div className="wrap">
            {RESULTS.map(([n, label]) => (
              <div key={n}>
                <p className="n"><CountUp value={n} /></p>
                <p>{label}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="band white">
          <div className="wrap budget">
            <div className="budget-text">
              <img src={`${IMG}/logo-international-schooling.webp`} alt="International Schooling" width={444} height={64} loading="lazy" decoding="async" />
              <h2>The budget wasn't the problem. <span className="grad">Who it was reaching was.</span></h2>
              <p>In 2025 the school grew just 7%. Leads were getting more expensive and quality was slipping. The obvious move was to spend more.</p>
              <p>Our audit found that <b>60% of ad spend was going to existing customers and people who already knew the school</b>. Every region saw much the same generic ads. A bigger budget would have bought more of the same.</p>
              <p>So we fixed that first. Then the budget grew, and growth went from 7% to 25%.</p>
            </div>
            <figure className="split">
              <h3>Spend on new families rose 3.6x on a 1.8x budget</h3>
              {/* Column heights follow the budgets (50 to 90), segments follow the split. */}
              <div className="cols">
                <div className="col">
                  <div className="stack before">
                    <div className="warm" style={{ flexGrow: 60 }}><b>60%</b>already knew the school</div>
                    <div className="new" style={{ flexGrow: 40 }}><b>40%</b>new</div>
                  </div>
                  <p>Before</p>
                </div>
                <div className="col">
                  <div className="stack">
                    <div className="warm" style={{ flexGrow: 20 }}><b>20%</b>warm</div>
                    <div className="new" style={{ flexGrow: 80 }}><b>80%</b>new families</div>
                  </div>
                  <p>After</p>
                </div>
              </div>
              <figcaption>Average monthly ad spend went from SGD 50K to SGD 90K, or roughly US$39K to US$70K. The 3.6x is calculated by applying the splits to those averages.</figcaption>
            </figure>
          </div>
        </section>

        <section id="changed" className="band">
          <div className="wrap changed">
            <div className="changed-head">
              <h2>"Parents interested in online school" <span className="grad">isn't an audience</span></h2>
              <p className="lead">A <mark>tennis family</mark> in Florida, a <mark>child being bullied</mark> in Texas and a <mark>teenager</mark> in Brazil can all choose the same school. They just need to hear a different reason.</p>
            </div>
            <div className="changed-list">
              {CHANGES.map((c) => (
                <div key={c.src} className="change">
                  <img src={`${IMG}/${c.src}.webp`} alt={c.alt} width={700} height={700} loading="lazy" decoding="async" />
                  <div>
                    <h3>{c.title}</h3>
                    <p><b>{c.lead}</b> {c.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="band dark">
          <div className="wrap">
            <div className="head-row">
              <h2>Look inside the ad account</h2>
              <p className="lead">A lead cost $7.50 in the UAE and $59.83 in Spain. In one shared campaign, you'd never see that. So every market got its own campaign, budget and message.</p>
            </div>
            <figure className="shot">
              <div className="scroller" tabIndex={0} role="group" aria-label="Meta Ads Manager screenshot">
                <img src={`${IMG}/ads-manager-latin-america.webp`} alt="Meta Ads Manager: Latin America 178 leads at $11.86, Brazil 250 at $11.97, Mexico 179 at $16.74, Colombia 166 at $18.00" width={1140} height={303} loading="lazy" decoding="async" />
              </div>
              <p className="swipe">Swipe the table to see costs.</p>
              <figcaption><b>773 leads in 30 days</b> from Latin America, Brazil, Mexico and Colombia. Form leads, before qualification. March 4 to April 2, 2026.</figcaption>
            </figure>
            <figure className="shot flip">
              <div className="scroller" tabIndex={0} role="group" aria-label="Meta Ads Manager screenshot">
                <img src={`${IMG}/ads-manager-four-markets.webp`} alt="Meta Ads Manager: UAE 23 leads at $7.50, China 61 at $22.95, Spain 20 at $59.83, Europe 9 at $12.35" width={1158} height={313} loading="lazy" decoding="async" />
              </div>
              <figcaption><b>Four markets, four very different costs.</b> UAE, China, Spain and Europe. Form leads, before qualification. March 1 to 31, 2026.</figcaption>
            </figure>
          </div>
        </section>

        <section id="cases" className="band" data-position="cases">
          <div className="wrap">
            <div className="head-row">
              <h2>Education is what we know best</h2>
              <p className="lead">International Schooling isn't our only education client. These four are in India.</p>
            </div>
            <CaseStudies />
          </div>
        </section>

        <section className="band peach">
          <div className="wrap">
            <div className="head-row">
              <h2>What clients say about us</h2>
              <h3>Straight from Ads Manager and client chats</h3>
              <p>Screenshots from client accounts and chats. Cropped for privacy. Every number is exactly as the platform shows it.</p>
            </div>
            <div className="wins">
              {WINS.map((col, i) => (
                <div key={i}>
                  {col.map((w) => (
                    <figure key={w.src} className="shot-card">
                      <img src={`${IMG}/${w.src}.webp`} alt={w.alt} width={w.width} height={w.height} loading="lazy" decoding="async" />
                      <WinCaption {...w} />
                    </figure>
                  ))}
                </div>
              ))}
            </div>
            {WIDE_WINS.map((w) => (
              <figure key={w.src} className="shot-card wide">
                <div className="scroller" tabIndex={0} role="region" aria-label={`${w.who} screenshot`}>
                  <img src={`${IMG}/${w.src}.webp`} alt={w.alt} width={w.width} height={w.height} loading="lazy" decoding="async" />
                </div>
                <WinCaption {...w} />
              </figure>
            ))}
          </div>
        </section>

        <section className="band white" data-position="audit">
          <div className="wrap audit">
            <ul className="sheet">
              {AUDIT.map(([q, a]) => (
                <li key={q}>
                  <Tick />
                  <p><b>{q}</b> {a}</p>
                </li>
              ))}
            </ul>
            <div>
              <h2>Your free audit shows who your budget is really reaching</h2>
              <p className="lead">You keep the findings, whether or not we work together.</p>
              <BookButton />
            </div>
          </div>
        </section>

        <section className="band white credit-band">
          <div className="wrap credit">
            <div className="credit-map">
              {/* One square per state plus DC: 35 of 51 filled. */}
              <div className="squares" aria-hidden="true">
                {Array.from({ length: 51 }, (_, i) => <i key={i} data-in={i < 35} />)}
              </div>
              <p className="big">34 states</p>
              <p>and Washington, DC have joined or said they will, as of December 21, 2026.</p>
              <p className="small"><a className="textlink" href="https://www.edweek.org/policy-politics/federal-school-choice-which-states-are-opting-in/2025/08">Source: Education Week tracker</a></p>
            </div>
            <div className="credit-text">
              <h2>From January, more US families may get help paying for private school</h2>
              <p>A new federal tax credit starts on January 1, 2027. It rewards donations to groups that give K-12 scholarships, and families can use those scholarships for private school tuition.</p>
              <p>Whether your school can accept them depends on your state and the scholarship group. If you can, your ads should say so.</p>
            </div>
          </div>
        </section>

        <section id="services" className="band white">
          <div className="wrap">
            <div className="head-row wide">
              <p className="kind">What we do</p>
              <h2>Everything it takes to fill your online school. <span className="grad">All run by one team.</span></h2>
              <p className="lead">Your ads, your pages and your admissions follow-up all affect enrollment. We work on them together, so more of the families you pay to reach become students.</p>
            </div>
            <div className="services">
              {SERVICES.map((v) => (
                <div key={v.title}>
                  <svg className="svc-icon" aria-hidden="true" width="52" height="52" viewBox="-6 -6 36 36" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d={v.icon} /></svg>
                  <h3>{v.title}</h3>
                  <p>{v.text}</p>
                  <ul>
                    {v.items.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="flywheel" className="band dark">
          <div className="wrap">
            <div className="head-row">
              <h2>The A3 Flywheel: how we run your account</h2>
              <p className="lead">On Meta, the ad itself now does much of the targeting. So we test new messages every week and let lead quality decide.</p>
            </div>
            <ol className="steps">
              {STEPS.map(([k, title, text]) => (
                <li key={k}>
                  <p className="k">{k}</p>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </li>
              ))}
            </ol>
            <figure className="wheel" role="group" aria-label="Diagram of the A3 Flywheel account structure">
              <div className="camp1">
                <p className="camp-t">Campaign 1: new families</p>
                <p>A new Pack each week. Yellow bars are winning ads.</p>
                <div className="packs">
                  {PACKS.map((p, i) => (
                    <div key={i} className="pack">
                      <FlowArrow />
                      <span>Pack {i + 1}</span>
                      <FlowArrow />
                      <div aria-hidden="true">
                        {Array.from({ length: p.ads }, (_, j) => <i key={j} data-win={j === p.win} />)}
                      </div>
                      <FlowArrow />
                    </div>
                  ))}
                </div>
                <p className="win">Winning ads get more of the budget</p>
              </div>
              <div className="camp2">
                <p className="camp-t">Campaign 2: warm families</p>
                <FlowArrow up />
                <p className="chip">Families who already know your school</p>
                <FlowArrow up />
                <p className="chip">Messages made just for them</p>
              </div>
              <figcaption>
                <svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#F97316" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M9 14 4 9l5-5" /><path d="M4 9h10a6 6 0 0 1 0 12h-3" /></svg>
                What we learn each week shapes the next Pack.
              </figcaption>
            </figure>
          </div>
        </section>

        <section id="pricing" className="band" data-position="pricing">
          <div className="wrap">
            <div className="center">
              <h2>How many enrollments would cover it?</h2>
              <p className="lead">Put in your own numbers before you talk to us.</p>
            </div>
            <div className="price">
              <Calculator />
              <div className="price-bar">
                <h2>Starting from $2,500 a month</h2>
                <p>Ad spend is separate and goes straight to Meta and Google.</p>
                <BookButton />
              </div>
            </div>
          </div>
        </section>

        <section id="team" className="band white">
          <div className="wrap">
            <h2>The people on your call run your account</h2>
            <div className="people">
              <div className="person">
                <img src={`${IMG}/mausam-arora.webp`} alt="Mausam Arora" width={600} height={600} loading="lazy" decoding="async" />
                <div>
                  <h3>Mausam Arora</h3>
                  <p className="role">Co-founder, Growth Strategist</p>
                  <p>12+ years building education businesses, from publishing and curriculum to co-founding an alternative school &amp; working with mainstream schools. He has sat on your side of the table.</p>
                  <a className="textlink" href="https://www.linkedin.com/in/mausamarora/">Mausam on LinkedIn</a>
                </div>
              </div>
              <div className="person">
                <img src={`${IMG}/kunal-mandal.webp`} alt="Kunal Mandal" width={600} height={600} loading="lazy" decoding="async" />
                <div>
                  <h3>Kunal Mandal</h3>
                  <p className="role">Co-founder, Meta Strategy</p>
                  <p>Has managed $3.2M+ in ad spend across 30+ brands, and runs full-funnel systems across Meta and Google.</p>
                  <a className="textlink" href="https://www.linkedin.com/in/kunal-meta-ads/">Kunal on LinkedIn</a>
                </div>
              </div>
            </div>
            <div className="bar-set">
              <h3>Nobody runs your ads until they have</h3>
              <ul>
                <li><b>5+ years</b> of running ads, hands-on</li>
                <li><b>$1M+ in ad spend</b> managed in a single year</li>
                <li><b>One platform they know deeply.</b> You get a Meta specialist and a Google specialist</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="band">
          <div className="wrap">
            <h2>Your first 90 days</h2>
            <dl className="days">
              {DAYS.map(([when, what]) => (
                <div key={when}>
                  <dt>{when}</dt>
                  <dd>{what}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="band match-band">
          <div className="wrap match">
          <div className="yes">
            <h2>We're a good fit if</h2>
            <ul>
              <li><Tick />You're a private school teaching online</li>
              <li><Tick />Tuition is $2,000 a year or more</li>
              <li><Tick />Admissions can call families within 24 hours</li>
              <li><Tick />You can tell us which leads enrolled</li>
            </ul>
          </div>
          <div className="no">
            <h2>We're not, if</h2>
            <ul>
              <li><Cross />You want the cheapest option</li>
              <li><Cross />You need results in week one</li>
              <li><Cross />Nobody can follow up on leads</li>
              <li><Cross />Your school is free to attend</li>
            </ul>
          </div>
          </div>
        </section>

        <section id="faq" className="band white">
          <div className="wrap faq">
            <h2 className="center">What online schools ask us</h2>
            {FAQ.map(([q, a], i) => (
              <details key={q} open={i === 0}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="band dark final" data-position="final">
          <div className="wrap">
            <h2>Find out who your ads are <span className="grad">really reaching</span></h2>
            <p className="lead">Bring your website, and your ad account if you have one. We'll show you what we'd fix first, and tell you if we're not the right fit.</p>
            <BookButton className="large" />
            <p>3 US onboarding spots in January. We reply within 24 hours.</p>
          </div>
        </section>
      </main>

      <footer className="ft">
        <div className="wrap">
          <div className="ft-top">
            <img src={`${IMG}/logo-acquirely-white.webp`} alt="Acquirely, the science behind scale" width={480} height={156} loading="lazy" decoding="async" />
            <div className="ft-contact">
              <a href="mailto:team@acquirely.in">team@acquirely.in</a>
              <a href="mailto:acquirely.contact@gmail.com">acquirely.contact@gmail.com</a>
            </div>
          </div>
          <div className="cities">
            <svg className="arc" aria-hidden="true" viewBox="0 0 1000 120" fill="none">
              <defs>
                <linearGradient id="os-arc" gradientUnits="userSpaceOnUse" x1="250" y1="0" x2="750" y2="0"><stop stopColor="#818CF8" /><stop offset="1" stopColor="#F97316" /></linearGradient>
              </defs>
              <path d="M250 104Q500-68 750 104" stroke="url(#os-arc)" strokeWidth="2.5" strokeDasharray="2 9" strokeLinecap="round" />
              <circle cx="250" cy="104" r="14" fill="#818CF8" fillOpacity=".25" /><circle cx="250" cy="104" r="6" fill="#818CF8" />
              <circle cx="750" cy="104" r="14" fill="#F97316" fillOpacity=".25" /><circle cx="750" cy="104" r="6" fill="#F97316" />
            </svg>
            <p>
              <span className="city"><b>Vancouver,</b> Canada</span>{" "}
              <span className="and">and</span>{" "}
              <span className="city"><b>New Delhi,</b> India</span>
            </p>
          </div>
          <div className="ft-notes">
            <p>Results come from individual client accounts and are not a promise of what you'll get. Yours will depend on your school, tuition, budget and market.</p>
            <p>This site is not part of the Meta or Facebook website and is not endorsed by Meta Platforms, Inc. Meta and Facebook are trademarks of Meta Platforms, Inc.</p>
          </div>
          <div className="ft-end">
            <p>© 2027 Acquirely. All rights reserved.</p>
            <div>
              <a href="/privacy-policy">Privacy policy</a>
              <a href="/term-and-services">Terms</a>
            </div>
          </div>
        </div>
      </footer>

      <div className="bookbar" data-position="bar">
        <BookButton />
      </div>
    </div>
  );
}
