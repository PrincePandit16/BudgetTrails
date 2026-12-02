"use client";

import { useState } from "react";
import { formatINR } from "@/lib/stories";

const expenses = [
  ["transport", "Transportation"],
  ["stay", "Accommodation"],
  ["food", "Food & drinks"],
  ["local", "Local transportation"],
  ["activities", "Activities & sightseeing"],
  ["extra", "Miscellaneous"],
] as const;

export function BudgetCalculator() {
  const [values, setValues] = useState<Record<string, number>>({ transport: 0, stay: 0, food: 0, local: 0, activities: 0, extra: 0 });
  const [travellers, setTravellers] = useState(1);
  const [days, setDays] = useState(1);
  const total = Object.values(values).reduce((sum, amount) => sum + amount, 0);
  return <section className="calculator">
    <div className="calculator-grid">
      {expenses.map(([key, label]) => <div className="form-field" key={key}>
        <label htmlFor={key}>{label} (₹)</label>
        <input id={key} type="number" min="0" step="100" inputMode="numeric" value={values[key]} onChange={(event) => setValues({ ...values, [key]: Math.max(0, Number(event.target.value)) })} />
      </div>)}
      <div className="form-field"><label htmlFor="travellers">Number of travellers</label><input id="travellers" type="number" min="1" max="50" value={travellers} onChange={(event) => setTravellers(Math.max(1, Number(event.target.value)))} /></div>
      <div className="form-field"><label htmlFor="days">Trip length in days</label><input id="days" type="number" min="1" value={days} onChange={(event) => setDays(Math.max(1, Number(event.target.value)))} /></div>
    </div>
    <div className="calculator-total"><span>Total trip budget<strong>{formatINR(total)}</strong></span><span>Per person<strong>{formatINR(total / travellers)}</strong></span><span>Average daily<strong>{formatINR(total / days)}</strong></span></div>
    <p className="disclaimer">This estimate is saved only in your browser and is not submitted anywhere.</p>
  </section>;
}
