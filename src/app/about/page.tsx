import type { Metadata } from "next";
export const metadata: Metadata = { title: "About BudgetTrails" };
export default function AboutPage() {
  return <section className="legal-page"><div className="eyebrow"><span className="eyebrow-dot" /> Why we wander</div><h1>Travel more. Spend less.</h1><p>BudgetTrails is a personal travel journal about seeing more of the world without needing a luxury budget. It brings together travel notes, trip costs and practical tips to make a journey easier to plan.</p><p>Stories are written and published by the site owner. The site is a static publication: readers can browse the journal, while new stories are added to its source and published through GitHub Pages.</p><p>Trip budgets are personal estimates. Check current fares, accommodation prices and local availability before planning your own visit.</p></section>;
}
