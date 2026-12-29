// The full case studies behind "Read more". Copy, numbers and images come from the client PDFs
// (Right Source Aviation, Propel, IP Study Hub, Agastya). Don't add claims that aren't in them.

export type Img = { src: string; alt: string; width: number; height: number; title?: string; caption?: string };
export type ChartData = { title: string; bars: [string, number][]; peak: number | number[]; note?: string };

export type Block =
  | { type: "text"; heading?: string; columns?: 1 | 3; items: [string, string[]][] }
  | { type: "split"; photo?: Img; heading: string; text?: string[]; list?: [string, string][] }
  | { type: "dots"; heading: string; groups: [string, number, string][]; note: string } // title, filled of 100, text
  | { type: "chart"; chart: ChartData }
  | { type: "shots"; heading?: string; intro?: string; shots: Img[]; note?: string }
  | { type: "photos"; heading?: string; intro?: string; columns: 1 | 2 | 3 | "3-equal" | 4; photos: Img[]; note?: string }
  | { type: "stats"; heading: string; stats: [string, string][] }
  | { type: "quotes"; heading: string; quotes: [string, string, string][] } // quote, name, role
  | { type: "callout"; title: string; text?: string };

export type Full = { title?: string; stats: [string, string][]; intro?: string; blocks: Block[] };

export const AGASTYA_LEADS: ChartData = {
  title: "Leads by month",
  bars: [["Aug", 0], ["Sep", 84], ["Oct", 1093], ["Nov", 257], ["Dec", 108]],
  peak: 2,
};

export const RSA: Full = {
  title: "Only 1 in 10 leads was worth a call. Here's how it became 1 in 2.",
  stats: [
    ["5×", "as many qualified leads from every 100"],
    ["10% → 50%", "of leads qualified, as reported by RSA's sales team"],
    ["~$3.20", "in ad spend per qualified lead today (estimate)"],
    ["$65K+", "the training fee those leads have to afford"],
  ],
  intro: "Leads were never the problem. Too many came from people who couldn't afford the training, or were still too young to start it. So we stopped paying to attract everyone.",
  blocks: [
    { type: "photos", columns: 1, photos: [{ src: "case-rsa-students", width: 960, height: 600, caption: "Right Source Aviation (RSA) students with a training aircraft.", alt: "Student pilots in uniform around a white RSA training aircraft" }] },
    {
      type: "split",
      photo: { src: "case-rsa-creative-fee", width: 720, height: 720, caption: "The fee, in plain sight: \"Starts from 60 lakhs+\".", alt: "RSA creative: Confused about how to become a pilot? CPL training fee starts from 60 lakhs+" },
      heading: "Everyone dreams of flying. Few can start this year.",
      text: [
        "Right Source Aviation trains airline pilots in India. It's a dream a lot of people share, so getting leads was easy.",
        "Then the sales team started calling.",
        "Some leads were still in ninth or tenth grade. Others had no way to fund training that starts at ₹60 lakh, about $65,000. Out of every ten people they called, about one was a real fit.",
        "RSA didn't want more leads. It wanted the right ones.",
        "The easy fix was to chase a lower cost per lead. But a cheap lead who can't enroll is still a wasted call.",
        "So we did something most advertisers avoid. We gave people reasons not to click.",
      ],
    },
    { type: "callout", title: "We put the price on the ad." },
    { type: "split", heading: "Why leads didn't qualify", list: [
      ["Age.", "Still in school, years away from training."],
      ["Funds.", "No way to cover the fee."],
    ] },
    { type: "text", heading: "Three filters before a lead reaches sales", columns: 3, items: [
      ["1. Who sees the ad", ["Targeting built around families earning ₹10 lakh or more a year. Students in grades 9 and 10 left out."]],
      ["2. What the ad says", ["The training fee is printed on it, so people can rule themselves out before they click."]],
      ["3. What the form asks", ["Age, family income and start date, so sales knows who to call first."]],
    ] },
    { type: "dots", heading: "40 more people worth calling in every 100 leads", groups: [
      ["Before: 10 in 100 qualified", 10, "Ten calls to find one good applicant."],
      ["After: 50 in 100 qualified", 50, "Two calls to find one good applicant."],
    ], note: "Qualification rates are tracked by RSA's sales team, not by Meta." },
    { type: "chart", chart: {
      title: "Average cost per lead, 2026 (in rupees)",
      bars: [["Jan 11 to Feb 9", 127], ["Feb 14 to Mar 15", 137], ["Mar 9 to Apr 8", 153], ["May 12 to Jun 10", 161]],
      peak: [],
      note: "Leads include WhatsApp conversations. Two report periods overlap in March.",
    } },
    { type: "text", columns: 1, items: [["What a qualified lead costs", ["Leads averaged about ₹150 each across our monthly reports. When half of them qualify, that's about ₹300, or $3.20, for a lead worth calling."]]] },
    {
      type: "shots",
      heading: "Inside Meta Ads Manager",
      shots: [{ src: "case-rsa-campaigns", width: 1238, height: 270, title: "April 1–29, 2026", caption: "Webinar and seminar campaigns highlighted", alt: "Meta Ads Manager, April 2026: 328 website leads at ₹174.84, 29 at ₹1,350.08, 367 messaging conversations at ₹89.97 and 40 form leads at ₹724.65" }],
      note: "The webinar and seminar campaigns, highlighted, brought in 695 of these 764 leads, at about ₹130 each. The other two cost far more. Screenshot cropped, highlights added.",
    },
    {
      type: "photos",
      heading: "The ad did the first round of screening",
      intro: "Each ad opens with the dream and follows it with the fee. The next step is a free webinar or a guidance session, where serious applicants can ask about costs before they commit.",
      columns: "3-equal",
      photos: [
        { src: "case-rsa-creative-career", width: 720, height: 720, alt: "RSA creative: Start your pilot career, with the training fee shown" },
        { src: "case-rsa-creative-journey", width: 720, height: 720, alt: "RSA creative: Your journey to becoming an airline pilot starts here, with the training fee shown" },
        { src: "case-rsa-creative-fee", width: 720, height: 720, alt: "RSA creative: Confused about how to become a pilot, with the training fee shown" },
      ],
      note: "RSA ad creatives, March 2026. \"CPL\" here means commercial pilot license.",
    },
    { type: "split", heading: "Four questions that save a sales call", text: ["We wrote these into the form for RSA's flight training page."], list: [
      ["How old are you?", "Rules out those too young to start"],
      ["What does your family earn in a year?", "Shows who can fund the training"],
      ["Where are you with your ground school exams?", "Shows how far along they are"],
      ["When do you plan to start?", "Within 3 months, or after a year"],
    ] },
    { type: "callout", title: "RSA didn't need more leads. It needed fewer of the wrong ones.", text: "Amounts converted at ₹93 to the dollar. Qualified leads are not enrollments." },
  ],
};

export const PROPEL: Full = {
  title: "They had no sales team. So we brought school leaders to them.",
  stats: [
    ["125+", "paid registrations in 2 months"],
    ["$26", "in ad spend per paid registration, on a $215 ticket"],
    ["$3.2K", "total ad spend"],
    ["$215K+", "in first-year business for Propel"],
  ],
  blocks: [
    {
      type: "photos",
      columns: 3,
      photos: [
        { src: "case-propel-room", width: 1456, height: 819, caption: "Immersion 2024, a paid conference on project-based learning. Wyndham Garden, Sonipat, Delhi NCR.", alt: "A full conference hall at Immersion 2024, with school leaders seated at round tables" },
        { src: "case-propel-vishnu-kant", width: 960, height: 564, caption: "Vishnu Kant, founder of Propel Curriculum, at Immersion 2024.", alt: "Vishnu Kant speaking into a microphone" },
        { src: "case-propel-paul-main", width: 1000, height: 819, caption: "A session with Paul Main, founder of Structural Learning, UK.", alt: "Paul Main leading a session" },
      ],
    },
    { type: "text", items: [
      ["The leads weren't the problem", [
        "In 2024, Propel Curriculum wanted leads. They were a team of seven in Delhi doing deep work in project-based learning, but only a few local schools used it. They wanted to go beyond Delhi.",
        "We asked who would follow up with the leads. There was no sales team.",
        "So we suggested something else: bring school leaders to one place, and let them experience the work for themselves.",
      ]],
      ["Then came the crazy part", [
        "In India, publishers usually sponsor these conferences. We told Propel to charge for theirs, and committed to bringing 100 school leaders.",
        "Vishnu Kant, the founder, said yes.",
        "For two months, our ads made the case for project-based learning, and for why a school leader should be in that room.",
      ]],
    ] },
    { type: "callout", title: "From November 29 to December 1, 2024, the room was full.", text: "Propel didn't have to chase those schools. They had already spent three days with its founder and its work. In the first year, that turned into more than $215K in business." },
    { type: "text", items: [
      ["What made it hard", [
        "A team of seven, with no salespeople.",
        "A paid ticket, in a market used to sponsored events.",
        "Three days and two nights away from school.",
      ]],
      ["Quiet for four weeks. Then the room filled.", [
        "Only 14 people registered in the first four weeks. In the last four, 114 did. Most of the room was filled in November, right before the event.",
      ]],
    ] },
    { type: "chart", chart: {
      title: "New registrations, by week starting",
      bars: [["Oct 10", 7], ["Oct 17", 3], ["Oct 24", 1], ["Oct 31", 3], ["Nov 7", 47], ["Nov 14", 16], ["Nov 21", 46], ["Nov 28", 5]],
      peak: [4, 5, 6, 7],
      note: "Immersion 2024 registration form: 128 entries, October 10 to November 29, 2024.",
    } },
    { type: "callout", title: "The world's largest school came in a group", text: "City Montessori School in Lucknow is the world's largest by enrollment. Between November 9 and 12, 27 of its educators registered. The school went on to adopt Propel's curriculum." },
    { type: "stats", heading: "Who registered", stats: [
      ["77%", "had more than 10 years of experience in education"],
      ["2 in 3", "held leadership or coordinator roles"],
      ["10+ states", "across India, plus a group from Nepal"],
    ] },
    {
      type: "photos",
      heading: "We sold the room, not the books",
      intro: "The campaign gave school leaders three reasons to come: what project-based learning could do for their school, who they would learn from, and who else would be there.",
      columns: 4,
      photos: [
        { src: "case-propel-creative-speakers", width: 640, height: 640, alt: "Immersion 2024 creative: Transform your school through PBL, with five speakers" },
        { src: "case-propel-creative-micki-evans", width: 640, height: 640, alt: "Immersion 2024 creative introducing speaker Micki Evans" },
        { src: "case-propel-creative-principals", width: 640, height: 640, alt: "Immersion 2024 creative: Attention school principals" },
        { src: "case-propel-creative-dates", width: 640, height: 640, alt: "Immersion 2024 creative with the dates and venue" },
      ],
      note: "Campaign creatives, 2024.",
    },
    {
      type: "photos",
      columns: 1,
      photos: [{ src: "case-propel-group", width: 1456, height: 640, caption: "Participants with Vishnu Kant and speaker Micki Evans at Immersion 2024.", alt: "Group photo of Immersion 2024 participants holding paper pinwheels" }],
    },
    { type: "quotes", heading: "What they took back", quotes: [
      ["I returned feeling inspired, empowered, and equipped to drive meaningful change.", "Richa Ahuja", "Headmistress"],
      ["Despite our decade-long experience with PBL, I gained fresh ideas, innovative strategies and new approaches.", "Nisha Khera", "School Leader"],
    ] },
    { type: "callout", title: "Propel asked for leads. What they needed was a room full of the right people.", text: "About ₹3L in ad spend and ₹2Cr+ in first-year business, converted at ₹93 to the dollar. Event images: Propel's Immersion 2024 highlights video. Quotes: Propel's Immersion website." },
  ],
};

export const IP_STUDY: Full = {
  title: "10,000 school visits a year. What if the schools reached out first?",
  stats: [
    ["877", "school inquiries in 12 weeks"],
    ["3.3×", "weekly inquiries, from week 1 to the week 6 peak"],
    ["$1.87", "in ad spend per Active Play inquiry"],
    ["~40%", "lower cost per school won (projected)"],
  ],
  intro: "IP Study Hub had more than 100 sales reps visiting schools cold. We used ads to find the interested schools first, so reps could travel for booked meetings instead.",
  blocks: [
    { type: "photos", columns: 1, photos: [{ src: "case-ip-study-active-play", width: 1425, height: 795, caption: "The Active Play page our ads send schools to.", alt: "Active Play page: Don't just change your kindergarten books, change the kindergarten experience" }] },
    {
      type: "split",
      photo: { src: "case-ip-study-principal", width: 806, height: 1010, caption: "Our ad to principals: \"Does your desk look like this every year?\"", alt: "IP Study creative: a principal at a desk behind a tall stack of sample textbooks" },
      heading: "The books weren't reaching the people who choose them",
      text: [
        "A sales rep could spend a whole day visiting schools, leave sample books at every stop, and still come home without meeting a single person who chose the textbooks.",
        "IP Study Hub had more than 100 reps making around 10,000 school visits a year. Most samples never reached a decision-maker.",
        "And the publisher paid either way. For travel, for hotels, for sample books.",
        "The usual answer is to hire more reps. We asked a different question: what if the school reached out first?",
      ],
    },
    { type: "text", heading: "So we turned the sales process around.", items: [
      ["1. The school raises its hand", ["Ads introduce the books. Interested schools fill out a form on the website."]],
      ["2. An expert shows the books", ["A product expert walks the school through them online."]],
      ["3. The school books a meeting", ["With the principal or department head, the people who decide."]],
      ["4. Only then does a rep travel", ["If the books aren't a fit, nobody pays for the trip."]],
    ] },
    { type: "callout", title: "What we expect this to change", text: "About 30% higher conversion and about 40% lower cost per school won. These are projections for this school year. We'll replace them with actual results when the sales cycle closes." },
    { type: "text", columns: 1, items: [["One rep's day in the field, or 35 school inquiries", ["They cost about the same. We estimate a rep's day in the field at ₹10,000, or about $108. At $3.10 per inquiry, with awareness ads included, the same money brings in about 35."]]] },
    { type: "chart", chart: {
      title: "School inquiries by week",
      bars: [["W1", 36], ["W2", 34], ["W3", 96], ["W4", 104], ["W5", 101], ["W6", 118], ["W7", 105], ["W8", 96], ["W9", 48], ["W10", 50], ["W11", 52], ["W12", 37]],
      peak: 5,
      note: "Week 1 starts October 8. Week 12 is five days. In December we cut the budget to match the sales team's capacity, and cost per inquiry also rose.",
    } },
    {
      type: "shots",
      heading: "Live from Meta Ads Manager",
      shots: [{ src: "case-ip-study-campaigns", width: 1568, height: 231, title: "October 8 – December 28, 2026", caption: "Website leads highlighted", alt: "Meta Ads Manager: Active Play with 726 website leads at ₹173.69 each, Cyber Tales with 151 at ₹624.68 each" }],
      note: "726 + 151 = 877 website inquiries. ₹173.69 is about $1.87.",
    },
    { type: "text", items: [
      ["Active Play: 726 inquiries", ["Kindergarten books. Almost 8 in every 100 clicks became an inquiry."]],
      ["Cyber Tales: 151 inquiries", ["An AI and robotics series for Grades 1 to 8. A newer subject, at $6.72 per inquiry."]],
    ] },
    {
      type: "photos",
      heading: "One product, one page, one clear next step",
      intro: "Kindergarten books and an AI series answer different questions for a principal. So each got its own ads and its own page, and both asked schools to see the books before deciding.",
      columns: 2,
      photos: [
        { src: "case-ip-study-page-active-play", width: 1350, height: 740, caption: "Active Play, for Nursery to UKG.", alt: "The Active Play page for kindergarten books" },
        { src: "case-ip-study-page-cyber-tales", width: 1350, height: 740, caption: "Cyber Tales, for Grades 1 to 8.", alt: "The Cyber Tales page: Don't just teach students about AI, teach them what they can do with it" },
      ],
    },
    {
      type: "split",
      photo: { src: "case-ip-study-form", width: 620, height: 634, caption: "The Active Play inquiry form.", alt: "Inquiry form asking for school name, name, designation, a verified WhatsApp number, state, city and email" },
      heading: "The form does the first round of qualifying",
      text: ["Before anyone picks up the phone, the sales team can see:"],
      list: [
        ["Who is asking.", "School name and designation"],
        ["If the number is real.", "WhatsApp check with a one-time code"],
        ["How big the school is.", "Student strength, from under 50 to 1,000+"],
        ["What they want.", "Catalogue, samples or a demo"],
      ],
    },
    { type: "callout", title: "IP Study Hub didn't need more reps. It needed its reps in front of schools that had already asked.", text: "Meta ads, October 8 to December 28, 2026. Total ad spend ₹2,52,737. Amounts converted at ₹93 to the dollar. A school may send more than one inquiry. Screenshot cropped, highlights added. Pages and form: ipstudyhub.com, December 29, 2026." },
  ],
};

export const AGASTYA: Full = {
  title: "A remote campus. A premium ticket. How we brought 84 school leaders together.",
  stats: [
    ["84", "school leaders paid to attend"],
    ["13×", "more leads in October than September, on 2.1× the ad spend"],
    ["1,542", "leads from Meta ads in total"],
    ["$51", "in ad spend per paid leader, on a ticket of up to $215"],
  ],
  blocks: [
    {
      type: "photos",
      columns: 3,
      photos: [
        { src: "case-agastya-group", width: 1280, height: 720, caption: "On stage at the Education Leaders Conclave, Agastya campus, Kuppam, December 2026.", alt: "Attendees of the Education Leaders Conclave 2026 gathered on stage" },
        { src: "case-agastya-stage", width: 960, height: 720, caption: "A session on the main stage.", alt: "A speaker presenting on the main stage" },
        { src: "case-agastya-amphitheater", width: 960, height: 720, caption: "Between sessions in the amphitheater.", alt: "Attendees seated at tables in the amphitheater" },
      ],
    },
    { type: "text", items: [
      ["It wasn't an easy room to fill", [
        "Agastya International Foundation is one of India's leading education nonprofits. It has worked tirelessly for rural education and reached more than 40 million children. But it wanted to be better known among private schools.",
        "Nitin Desai, CEO of Navam Innovation Foundation and Chief Advisor, Strategic Partnerships at Agastya, had been discussing this with our co-founder, Mausam Arora, for a long time. Out of those conversations came an idea: bring private school founders, principals and academic heads together to shape a roadmap for schools in the AI era.",
        "It became the Education Leaders Conclave 2026. And once again, we took on the job of filling the room.",
      ]],
      ["What made it hard", [
        "The campus is in Kuppam, about 75 miles (120 km) from Bengaluru, the nearest major city. Most of these leaders had never been there. Tickets cost up to $215, and the ad account had almost no history.",
        "And buying the ticket was only the first yes. They also had to plan their travel well in advance and give up three days.",
        "We started with what had worked for Propel, whose paid conference for school leaders we ran ads for in 2024. Then we kept testing new angles.",
      ]],
    ] },
    { type: "callout", title: "From December 10 to 12, 84 leaders from premium schools across India were in that room." },
    { type: "text", items: [
      ["13× more leads on just 2.1× the ad spend", ["Monthly leads went from 84 in September to 1,093 in October, after we added lead forms inside Facebook and Instagram."]],
      ["First, get seen", ["From August, one awareness campaign reached 5.85M people for about $190."]],
      ["Then, get leads", ["In October, speaker-led ads and in-app forms made it easy to raise a hand."]],
      ["Then, fill seats", ["South India campaigns, retargeting and \"final call\" ads worked on turning interest into bookings."]],
    ] },
    {
      type: "shots",
      shots: [
        { src: "case-agastya-september", width: 1568, height: 478, title: "September: 84 leads", caption: "on ₹67,663 of ad spend", alt: "Meta Ads Manager, September 2026: 69, 6 and 9 website leads across three campaigns" },
        { src: "case-agastya-october", width: 1568, height: 478, title: "October: 1,093 leads", caption: "on ₹143,724 of ad spend", alt: "Meta Ads Manager, October 2026: 978 and 52 form leads, 33 and 25 website leads" },
      ],
      note: "October's highlighted rows add up to 1,088. The account report counts 1,093 leads across all campaigns. Meta Ads Manager, Agastya account. Cropped screenshots taken December 28, 2026. Highlights added.",
    },
    {
      type: "photos",
      heading: "Fewer views. More than twice the clicks.",
      intro: "September was about being seen. In October, the message moved to speakers, registration and the AI conversation. Views across Facebook and Instagram fell from 12.7M to 0.8M, but link clicks rose from about 3,300 to 7,600.",
      columns: 2,
      photos: [
        { src: "case-agastya-insights-september", width: 470, height: 441, caption: "Facebook, September 2026: 6.4M views, 1.2K link clicks.", alt: "Facebook insights for September 2026 showing 6.4M views" },
        { src: "case-agastya-insights-october", width: 514, height: 482, caption: "Facebook, October 2026: 582.8K views, 5.4K link clicks.", alt: "Facebook insights for October 2026 showing 582.8K views" },
      ],
      note: "Meta insights, July 1 to December 10, 2026. Views include paid and organic; 99% were paid.",
    },
    {
      type: "photos",
      heading: "62 posts, one countdown",
      columns: 4,
      photos: [
        { src: "case-agastya-post-59-days", width: 640, height: 743, alt: "Post: 59 days are left! Explore the future of learning" },
        { src: "case-agastya-post-47-days", width: 640, height: 743, alt: "Post: 47 days left. Discover how AI can support" },
        { src: "case-agastya-post-35-days", width: 640, height: 743, alt: "Post: 35 days until we explore what's next for education" },
        { src: "case-agastya-post-3-days", width: 640, height: 763, alt: "Post: Three days to go, with two of the speakers" },
      ],
      note: "Campaign posts from October to December 2026.",
    },
    { type: "callout", title: "Agastya wanted private schools to know its work. 84 of their leaders came to see it for themselves.", text: "Meta ads, August 15 to December 23, 2026. ₹3,98,844 spent, about $4.3K at ₹93 to the dollar." },
  ],
};
