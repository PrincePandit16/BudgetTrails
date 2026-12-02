import type { Metadata } from "next";
import { ExploreStories } from "@/components/explore-stories";
import { stories } from "@/lib/stories";

export const metadata: Metadata = {
  title: "Explore budget travel stories",
  description: "Find honest travel stories, local tips and trip budgets from travellers around India.",
};

export default function ExplorePage() {
  return (
    <>
      <div className="page-heading">
        <div className="eyebrow"><span className="eyebrow-dot" /> Find your next somewhere</div>
        <h1>Stories from the road.</h1>
        <p>First-hand travel notes, real trip costs, and the small details that make a place feel like yours.</p>
      </div>
      <ExploreStories stories={stories} />
    </>
  );
}
