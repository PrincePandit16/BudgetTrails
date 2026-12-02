import Link from "next/link";
import Image from "next/image";
import { ArrowDownRight, ArrowRight, BadgeIndianRupee, Compass, Mountain, Palmtree, Sparkles, TentTree } from "lucide-react";
import { StoryCard } from "@/components/story-card";
import { stories } from "@/lib/stories";

const categories = [
  { title: "Under ₹1,000", note: "Little trips, big memories", icon: <BadgeIndianRupee size={18} />, href: "/explore" },
  { title: "Mountain escapes", note: "Find your quiet up high", icon: <Mountain size={18} />, href: "/explore" },
  { title: "Beach days", note: "Take the scenic route", icon: <Palmtree size={18} />, href: "/explore" },
  { title: "Slow travel", note: "Stay a little longer", icon: <TentTree size={18} />, href: "/explore" },
];

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-dot" /> A little more out there</div>
          <h1>Travel more.<br /><em>Spend less.</em></h1>
          <p>Travel notes, careful budgets, and the kind of local tips you wish you knew before you went.</p>
          <div className="hero-actions">
            <Link className="button button-dark" href="/explore">Find your next trip <ArrowRight size={15} /></Link>
            <Link className="button button-outline" href="/calculator">Plan a budget <ArrowDownRight size={15} /></Link>
          </div>
          <div className="hero-stats">
            <div className="hero-stat"><strong>Personal</strong><span>travel stories</span></div>
            <div className="hero-stat"><strong>Practical</strong><span>trip budgets</span></div>
            <div className="hero-stat"><strong>Local</strong><span>tips that help</span></div>
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-photo">
            <Image src="https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1500&q=88" alt="Snow-capped Himalayan mountains above the clouds" fill priority sizes="(max-width: 680px) 100vw, 50vw" className="hero-hero-image" />
            <div className="hero-caption"><small>Himachal Pradesh, India</small><h2>Somewhere above the clouds</h2></div>
          </div>
          <div className="floating-note"><div className="note-icon"><Compass size={17} /></div><div><strong>Go a little further</strong><span>Spend a little less doing it.</span></div></div>
        </div>
      </section>

      <section className="section section-tint">
        <div className="section-inner">
          <div className="section-top">
            <div><div className="section-label">Notes from the road</div><h2>Stories worth taking the long way for.</h2></div>
            <Link className="text-link" href="/explore">All travel stories <ArrowRight size={14} /></Link>
          </div>
          <div className="story-grid">{stories.slice(0, 3).map((story) => <StoryCard key={story.slug} story={story} />)}</div>
          <p className="disclaimer">These are sample stories. Add your own stories in the project source before publishing.</p>
        </div>
      </section>

      <section className="category-section">
        <div className="section-inner">
          <div className="section-top">
            <div><div className="section-label">Find your kind of trip</div><h2>Where are you dreaming of?</h2></div>
            <Sparkles size={20} color="#8c9d8e" />
          </div>
          <div className="category-grid">{categories.map((category) => <Link className="category-card" href={category.href} key={category.title}>
            <div className="category-icon">{category.icon}</div><strong>{category.title}</strong><span>{category.note}</span>
          </Link>)}</div>
        </div>
      </section>

      <section className="community-banner">
        <div><div className="section-label">A personal travel journal</div><h2>Stories from the road.</h2><p>Read one traveller&apos;s notes, practical tips, and trip budgets.</p></div>
        <Link className="button button-dark" href="/explore">Read the stories <ArrowRight size={15} /></Link>
      </section>
    </>
  );
}
