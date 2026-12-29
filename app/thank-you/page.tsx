import type { Metadata } from "next";
import { ecomBody as openSans, ecomDisplay as montserrat } from "@/lib/fonts";
import { IMG } from "../online-schools/shared";
import LeadEvent from "./LeadEvent";
import "../online-schools/online-schools.css";
import "./thank-you.css";

// Zoho Bookings sends people here after they book, and LeadEvent reports the Meta "Lead".
export const metadata: Metadata = {
  title: "You're booked | Acquirely",
  robots: { index: false, follow: false },
};

const STEPS = [
  ["Find the invite", "The confirmation goes to the email you booked with. If it isn't in your inbox, check spam."],
  ["Have a few numbers handy", "What you spend on ads each month, what a new student or customer is worth, and how many you bring in. Rough figures are fine."],
  ["Bring whoever runs your ads", "If someone else manages your ad account, forward them the invite."],
];

export default function LeadThankYouPage() {
  return (
    <div className={`os ty ${montserrat.variable} ${openSans.variable}`}>
      <LeadEvent />
      <main>
        <section className="ty-hero">
          <div className="wrap">
            <a href="/">
              <img src={`${IMG}/logo-acquirely.webp`} alt="Acquirely home" width={480} height={156} />
            </a>
            <svg aria-hidden="true" width="84" height="84" viewBox="0 0 84 84" fill="none">
              <circle cx="42" cy="42" r="42" fill="#4F46E5" />
              <path d="M26 43l11 11 22-23" stroke="#fff" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <h1>Thank you. <span className="grad">Your call is booked.</span></h1>
            <p className="lead">Check your email for the confirmation and calendar invite.</p>
          </div>
        </section>

        <section className="band white">
          <div className="wrap">
            <h2 className="center">Before we talk</h2>
            <ol className="ty-steps">
              {STEPS.map(([title, text], i) => (
                <li key={title}>
                  <span aria-hidden="true">{i + 1}</span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </li>
              ))}
            </ol>
            <p className="center"><a className="btn" href="/#cases">Read our case studies</a></p>
          </div>
        </section>
      </main>

      <footer className="ty-foot">
        <div className="wrap">
          <p>Need to change something? Email <a href="mailto:team@acquirely.in">team@acquirely.in</a></p>
          <p className="small"><a href="/privacy-policy">Privacy policy</a> <a href="/term-and-services">Terms</a></p>
        </div>
      </footer>
    </div>
  );
}
