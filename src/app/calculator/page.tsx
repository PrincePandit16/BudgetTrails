import type { Metadata } from "next";
import { BudgetCalculator } from "@/components/budget-calculator";

export const metadata: Metadata = { title: "Travel budget calculator", description: "Plan transportation, accommodation and daily expenses for your next trip." };

export default function CalculatorPage() {
  return <>
    <div className="page-heading"><div className="eyebrow"><span className="eyebrow-dot" /> Spend with a little more certainty</div><h1>Your trip, your budget.</h1><p>Add up the moving parts and get a quick estimate for your next adventure. Prices are yours to edit as plans take shape.</p></div>
    <BudgetCalculator />
  </>;
}
