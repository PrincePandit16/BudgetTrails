import Link from "next/link";
import { Compass, Instagram, Mail } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <Link className="brand brand-footer" href="/"><span className="brand-mark"><Compass size={20} /></span><span>budget<span className="brand-light">trails</span></span></Link>
          <p>Good stories. Real budgets. More reasons to go.</p>
        </div>
        <div className="footer-links">
          <div><h3>Discover</h3><Link href="/explore">Travel stories</Link><Link href="/calculator">Budget calculator</Link><Link href="/destinations">Destinations</Link></div>
          <div><h3>The journal</h3><Link href="/community">Travel stories</Link><Link href="/about">About BudgetTrails</Link></div>
          <div><h3>Say hello</h3><a href="mailto:hello@budgettrails.in"><Mail size={14} /> Contact us</a><a href="https://instagram.com" target="_blank" rel="noreferrer"><Instagram size={14} /> Instagram</a><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link></div>
        </div>
      </div>
      <div className="footer-bottom"><span>© 2026 BudgetTrails. Made for the long way around.</span><span>A personal travel journal.</span></div>
    </footer>
  );
}
