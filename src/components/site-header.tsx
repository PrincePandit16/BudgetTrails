"use client";

import Link from "next/link";
import { useState } from "react";
import { Compass, Menu, X } from "lucide-react";

const links = [
  ["Explore", "/explore"],
  ["Destinations", "/destinations"],
  ["Travel stories", "/explore"],
  ["Journal", "/community"],
  ["About", "/about"],
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="nav-wrap">
        <Link className="brand" href="/" aria-label="BudgetTrails home">
          <span className="brand-mark"><Compass size={21} strokeWidth={2.2} /></span>
          <span>budget<span className="brand-light">trails</span></span>
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          {links.map(([label, href]) => <Link key={label} href={href}>{label}</Link>)}
        </nav>
        <div className="nav-actions">
          <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}>
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
      {open && <nav className="mobile-nav" aria-label="Mobile navigation">
        {links.map(([label, href]) => <Link key={label} href={href} onClick={() => setOpen(false)}>{label}</Link>)}
        <Link href="/calculator" onClick={() => setOpen(false)}>Budget calculator</Link>
      </nav>}
    </header>
  );
}
