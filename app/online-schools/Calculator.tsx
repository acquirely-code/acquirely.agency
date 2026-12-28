"use client";

import { useState } from "react";

const FEE = 2500; // starting monthly fee
const usd = (n: number) => `$${n.toLocaleString("en-US")}`;

export default function Calculator() {
  const [tuition, setTuition] = useState(8000);
  const [spend, setSpend] = useState(10000);
  const need = Math.ceil((spend + FEE) / tuition);

  return (
    <div className="calc">
      <div className="calc-out" aria-live="polite">
        <p className="calc-n">{need}</p>
        <p>{`${need === 1 ? "enrollment" : "enrollments"} a month would bring in enough tuition to cover your ads and our fee.`}</p>
      </div>
      <div className="calc-in">
        <div>
          <label htmlFor="tuition">
            <span>Yearly tuition per student</span>
            <output htmlFor="tuition">{usd(tuition)}</output>
          </label>
          <input id="tuition" type="range" min={2000} max={25000} step={500} value={tuition} onChange={(e) => setTuition(+e.target.value)} />
        </div>
        <div>
          <label htmlFor="spend">
            <span>Monthly ad spend</span>
            <output htmlFor="spend">{usd(spend)}</output>
          </label>
          <input id="spend" type="range" min={2000} max={60000} step={1000} value={spend} onChange={(e) => setSpend(+e.target.value)} />
        </div>
        <p className="small">
          Includes our base fee, which starts from $2,500 a month. <br />
          Counts first-year tuition only, before your teaching costs.
        </p>
      </div>
    </div>
  );
}
