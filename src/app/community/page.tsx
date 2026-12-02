import type { Metadata } from "next";
import { Map, PenLine } from "lucide-react";
import { StoryCard } from "@/components/story-card";
import { stories } from "@/lib/stories";

export const metadata: Metadata = { title: "The journal", description: "A personal travel journal with practical notes and budgets." };
export default function CommunityPage() {
  return <>
    <div className="page-heading community-heading"><div className="eyebrow"><span className="eyebrow-dot" /> One traveller, many roads</div><h1>A personal travel journal.</h1><p>BudgetTrails is a place for practical travel notes: what a journey cost, what was worth seeing, and the details to know before you go.</p></div>
    <section className="section section-tint"><div className="section-inner">
      <div className="community-principles"><div><Map size={19} /><h2>Practical, not perfect</h2><p>Useful routes, grounded suggestions, and room for plans to change.</p></div><div><PenLine size={19} /><h2>Written by the owner</h2><p>Stories are added to the site source and published as part of the journal.</p></div></div>
      <div className="section-top community-stories-title"><div><div className="section-label">Notes from the road</div><h2>Read, wander, get inspired.</h2></div></div>
      <div className="story-grid">{stories.slice(0, 3).map((story) => <StoryCard key={story.slug} story={story} />)}</div>
      <p className="disclaimer">Sample stories shown for preview. Replace them with your own writing before launch.</p>
    </div></section>
  </>;
}
