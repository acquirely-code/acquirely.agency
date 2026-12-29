// The full case studies behind "Read more". Copy, numbers and images come from the client PDFs
// (Right Source Aviation, IP Study Hub, Agastya). Don't add claims that aren't in them.

export type Img = { src: string; alt: string; width: number; height: number; title?: string; caption?: string };
export type ChartData = { title: string; bars: [string, number][]; peak: number; note?: string };

export type Block =
  | { type: "text"; items: [string, string[]][] }
  | { type: "chart"; chart: ChartData }
  | { type: "shots"; heading?: string; intro?: string; shots: Img[]; note?: string }
  | { type: "photos"; heading?: string; intro?: string; columns: 2 | 3 | 4; photos: Img[]; note?: string }
  | { type: "callout"; title: string; text?: string };

export type Full = { title?: string; stats: [string, string][]; blocks: Block[] };

export const AGASTYA_LEADS: ChartData = {
  title: "Leads by month",
  bars: [["Aug", 0], ["Sep", 84], ["Oct", 1093], ["Nov", 257], ["Dec", 108]],
  peak: 2,
};

export const RSA: Full = {
  title: "Only 1 in 10 inquiries qualified. How did that become 1 in 2?",
  stats: [
    ["5×", "as many qualified leads per 100 inquiries"],
    ["80%", "lower estimated cost per qualified lead"],
    ["10% → 50%", "share of inquiries that qualified"],
  ],
  blocks: [
    { type: "text", items: [
      ["What the cost per inquiry missed", [
        "Right Source Aviation, a pilot training academy in India, could attract inquiries at a low cost. The sales team saw the problem when it followed up. Only about 10 of every 100 inquiries came from applicants who were a good fit.",
        "The training cost roughly US$38,000 to US$65,000. Some applicants had no way to fund it. Others were still in ninth or tenth grade. They wanted to fly, but they were years away from starting.",
      ]],
      ["Who could take the next step?", [
        "We used income-based audience filters and excluded students in grades 9 and 10. We also tailored each ad to the applicant's stage of training.",
        "Someone exploring a career as a pilot could attend a webinar about training costs. A licensed pilot could reserve a spot in an advanced course for a specific aircraft.",
      ]],
      ["What changed for the sales team", [
        "Before, the team had to work through about ten inquiries to find one qualified applicant. Afterward, it took just two. That gave the team 40 more qualified prospects for every 100 inquiries, while the average cost per inquiry stayed about the same.",
      ]],
      ["How we calculated the savings", [
        "Right Source Aviation's sales team reported the qualification rates. At a steady cost per inquiry, paying for two inquiries instead of ten to find one qualified applicant reduces the estimated cost by 80%. These figures measure qualified leads, not enrollments.",
      ]],
    ] },
    {
      type: "shots",
      heading: "Inside the ad account",
      intro: "The campaign reports show why it matters to follow an inquiry beyond the first click. Meta counts a message, a form submission and a website lead as different results. The sales team determines which applicants qualify.",
      shots: [
        { src: "case-rsa-march-2024", width: 1436, height: 485, title: "March 1–30, 2024", caption: "Messaging conversations and form leads", alt: "Meta Ads Manager, March 2024: messaging conversations and form leads, 133,213.82 rupees total spent" },
        { src: "case-rsa-april-2026", width: 1436, height: 485, title: "April 1–29, 2026", caption: "Website leads, messages and form leads", alt: "Meta Ads Manager, April 2026: website leads, messages and form leads, 246,280.63 rupees total spent" },
      ],
      note: "Source: Meta Ads Manager. Spend appears in Indian rupees. The two periods have different budgets and campaign mixes, so their totals cannot establish the change in qualification rate.",
    },
    { type: "callout", title: "What would your admissions team find?", text: "Take your last 100 inquiries. How many families needed a grade you offer, could cover tuition and wanted to start this term? Divide the ad spend that generated those inquiries by the number of families who qualified. That's your cost per qualified inquiry." },
  ],
};

export const IP_STUDY: Full = {
  stats: [
    ["878", "school inquiries in under 12 weeks"],
    ["3.3×", "as many inquiries in week 6 as in week 1"],
    ["~40%", "projected reduction in cost per school won"],
  ],
  blocks: [
    { type: "text", items: [
      ["The cost of a cold visit", [
        "A sales rep could spend a day visiting schools, leave sample books at every stop and still come home without meeting a single person who chose the textbooks.",
        "At IP Study Hub, a K–8 publisher in India, more than 100 reps made around 10,000 school visits a year. Most samples never reached a decision-maker.",
        "We estimate that one rep's day in the field costs about INR 10,000. Even when no one agreed to meet, the publisher still paid for travel, hotels and sample books.",
      ]],
      ["What if the school reached out first?", [
        "We introduced Active Play and Cyber Tales through Meta ads. Interested schools filled out a form on IP Study Hub's website. A product expert then walked them through the books online.",
        "Reps traveled only after a principal or department head booked a meeting. If a school decided during the demo that the books weren't a fit, the team could skip the trip and save the travel and sampling costs.",
      ]],
    ] },
    { type: "callout", title: "With fewer wasted trips, we projected that IP Study Hub would spend about 40% less to win each new school." },
    { type: "text", items: [
      ["Inside the ad account", ["Weekly inquiries rose from 36 at launch to a peak of 118 in week six. By December 28, the campaigns had generated 878 inquiries."]],
      ["Why we reduced the budget in December", ["As schools prepared to choose their books, we reduced the budget to match the sales team's capacity. Reps could spend more time following up with schools already considering IP Study Hub's books."]],
    ] },
    { type: "chart", chart: {
      title: "Weekly website inquiries, October 8 – December 28, 2026",
      bars: [["1", 36], ["2", 34], ["3", 96], ["4", 104], ["5", 101], ["6", 118], ["7", 105], ["8", 96], ["9", 48], ["10", 50], ["11", 53], ["12*", 37]],
      peak: 5,
      note: "* Week 12 covers December 24–28, a five-day period. Each inquiry represents a website form submission. A school may submit more than one inquiry.",
    } },
    {
      type: "shots",
      shots: [{ src: "case-ip-study-ads-manager", width: 1600, height: 446, title: "Meta Ads Manager", caption: "October 2 – December 2, 2026", alt: "Meta Ads Manager: Active Play with 568 website leads and Cyber Tales with 117 website leads" }],
      note: "Active Play generated 568 website inquiries and Cyber Tales generated 117. These 685 inquiries are part of the 878 shown above. The screenshot ends December 2, while the chart runs through December 28.",
    },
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
