import type { Metadata } from "next";
import { stories } from "@/lib/stories";

export const metadata: Metadata = {
  title: "Image credits",
  description: "Creators, sources, and licenses for BudgetTrails story photos.",
};

export default function ImageCreditsPage() {
  const creditedStories = stories.filter((story) => story.imageCredit);

  return (
    <section className="legal-page">
      <div className="eyebrow"><span className="eyebrow-dot" /> Photo sources</div>
      <h1>Image credits</h1>
      <p>These images are shared under the licenses listed below. They have been cropped and resized for display.</p>
      {creditedStories.map((story) => {
        const credit = story.imageCredit;
        if (!credit) return null;

        return (
          <div className="image-credit-entry" key={story.slug}>
            <h2>{story.destination}</h2>
            <p><strong>Creator:</strong> {credit.author}</p>
            <p><strong>Source:</strong> <a href={credit.sourceUrl} target="_blank" rel="noopener noreferrer">Wikimedia Commons file page</a></p>
            <p><strong>License:</strong> <a href={credit.licenseUrl} target="_blank" rel="noopener noreferrer">{credit.license}</a></p>
            <p><strong>Changes:</strong> Cropped and resized for BudgetTrails.</p>
          </div>
        );
      })}
    </section>
  );
}
