import type { Metadata } from "next";
import { ExploreStories } from "@/components/explore-stories";
import { stories } from "@/lib/stories";

export const metadata: Metadata = {
  title: "Explore budget travel stories",
  description: "Read a first-hand Karnataka backpacking trip with practical travel notes and an approximate budget.",
};

export default function ExplorePage() {
  return (
    <>
      <div className="page-heading">
        <div className="eyebrow"><span className="eyebrow-dot" /> Find your next somewhere</div>
        <h1>Stories from the road.</h1>
        <p>First-hand travel notes, approximate trip costs, and the small details that make a place feel like yours.</p>
      </div>
      <ExploreStories stories={stories} />
    </>
  );
}
