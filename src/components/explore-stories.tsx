"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { StoryCard } from "@/components/story-card";
import type { Story } from "@/lib/stories";

export function ExploreStories({ stories }: { stories: Story[] }) {
  const [query, setQuery] = useState("");
  const [budget, setBudget] = useState("");
  const [category, setCategory] = useState("");
  const matches = useMemo(() => stories.filter((story) => {
    const searchTarget = `${story.title} ${story.destination} ${story.state} ${story.excerpt}`.toLowerCase();
    return searchTarget.includes(query.toLowerCase())
      && (!budget || (story.cost !== undefined && story.cost <= Number(budget)))
      && (!category || story.category === category);
  }), [query, budget, category, stories]);

  return <>
    <div className="explore-tools">
      <div className="search-filter">
        <label className="search-box"><Search size={16} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search a place, a feeling, a story..." aria-label="Search stories" /></label>
        <select value={budget} onChange={(event) => setBudget(event.target.value)} aria-label="Filter by maximum budget">
          <option value="">Any budget</option><option value="1000">Under ₹1,000</option><option value="3000">Under ₹3,000</option><option value="5000">Under ₹5,000</option>
        </select>
        <select value={category} onChange={(event) => setCategory(event.target.value)} aria-label="Filter by travel style">
          <option value="">All travel styles</option>{Array.from(new Set(stories.map((story) => story.category))).map((name) => <option key={name}>{name}</option>)}
        </select>
      </div>
    </div>
    <div className="explore-results">
      <p className="result-count">{matches.length} {matches.length === 1 ? "story" : "stories"} to wander through</p>
      {matches.length ? <div className="story-grid">{matches.map((story) => <StoryCard key={story.slug} story={story} />)}</div>
        : <div className="empty-state"><Search size={21} /><h3>No stories found just yet.</h3><p>Try a different place or widen your budget.</p></div>}
      <p className="disclaimer">Stories are personal travel notes. Costs and availability can change, so check current details before you travel.</p>
    </div>
  </>;
}
