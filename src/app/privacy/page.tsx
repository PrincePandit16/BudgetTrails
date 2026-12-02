import type { Metadata } from "next";
export const metadata: Metadata = { title: "Privacy" };
export default function PrivacyPage() {
  return <section className="legal-page"><div className="eyebrow"><span className="eyebrow-dot" /> The details</div><h1>Privacy, in plain language.</h1><p>BudgetTrails is an early MVP. When connected to your Supabase project, account details and stories you submit are stored in that project. Public stories, profile details and uploaded public images may be visible to anyone on the internet.</p><p>Authentication is handled by Supabase. This app does not intentionally collect analytics or sell personal information. Do not include sensitive personal information in public stories or comments.</p><p>For questions about an account or submitted content, contact <a href="mailto:hello@budgettrails.in">hello@budgettrails.in</a>. Replace this starter notice with a policy reviewed for your operating region before public launch.</p></section>;
}
