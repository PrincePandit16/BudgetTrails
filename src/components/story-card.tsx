import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Clock3, MapPin } from "lucide-react";
import type { Story } from "@/lib/stories";
import { formatBudget, getStoryImageSrc } from "@/lib/stories";

export function StoryCard({ story, featured = false }: { story: Story; featured?: boolean }) {
  return (
    <article className={`story-card${featured ? " story-card-featured" : ""}`}>
      <Link href={`/stories/${story.slug}`} className="story-image-wrap" aria-label={`Read ${story.title}`}>
        {story.image
          ? <Image src={getStoryImageSrc(story.image)} alt={story.imageAlt || `${story.destination} travel story`} fill sizes="(max-width: 680px) 100vw, (max-width: 900px) 50vw, 33vw" className="story-image" />
          : <span className="story-image-placeholder" aria-hidden="true">Photo coming soon</span>}
        <span className="story-tag">{story.tag}</span>
        <span className="image-arrow"><ArrowUpRight size={17} /></span>
      </Link>
      <div className="story-card-content">
        <div className="story-location"><MapPin size={13} /> {story.destination}, {story.state}</div>
        <h3><Link href={`/stories/${story.slug}`}>{story.title}</Link></h3>
        <p>{story.excerpt}</p>
        <div className="story-card-meta">
          <div className="author-mini"><span className="avatar" style={story.authorAvatar ? { backgroundImage: `url("${story.authorAvatar}")`, backgroundSize: "cover", color: "transparent" } : undefined}>{story.author[0]}</span><span>{story.author}</span></div>
          <div className="story-cost"><strong>{formatBudget(story)}</strong>{story.days && <span> · {story.days} days</span>}</div>
        </div>
        {story.date && <div className="story-date"><Clock3 size={12} /> {story.date}</div>}
      </div>
    </article>
  );
}
