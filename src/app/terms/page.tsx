import type { Metadata } from "next";
export const metadata: Metadata = { title: "Terms" };
export default function TermsPage() {
  return <section className="legal-page"><div className="eyebrow"><span className="eyebrow-dot" /> A few ground rules</div><h1>Share thoughtfully.</h1><p>Only publish material you have the right to share. Be respectful, avoid personal information about others, and do not post unlawful, abusive, misleading or harmful content.</p><p>Travel budgets are personal experiences, not guaranteed prices or professional advice. Confirm current travel, accommodation and safety details independently before you go.</p><p>BudgetTrails is an early product preview. These notes are not a substitute for reviewed terms of service; add jurisdiction-specific terms and moderation procedures before production launch.</p></section>;
}
