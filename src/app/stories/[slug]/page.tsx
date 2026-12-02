import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { formatBudget, formatINR, getStoryImageSrc, stories } from "@/lib/stories";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return stories.map((story) => ({ slug: story.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const story = stories.find((item) => item.slug === slug);
  if (!story) return { title: "Story not found" };

  const title = story.seoTitle || story.title;
  const description = story.metaDescription || story.excerpt;
  return {
    title,
    description,
    alternates: { canonical: `/stories/${story.slug}` },
    openGraph: { title, description, images: story.image ? [getStoryImageSrc(story.image)] : undefined, type: "article" },
  };
}

export default async function StoryPage({ params }: Props) {
  const { slug } = await params;
  const story = stories.find((item) => item.slug === slug);
  if (!story) notFound();

  return <article className="article-wrap">
    <Link href="/explore" className="article-back"><ArrowLeft size={14} /> All stories</Link>
    <header className="article-head">
      <div className="eyebrow"><span className="eyebrow-dot" /> {story.destination}, {story.state}</div>
      <h1>{story.title}</h1>
      <p>{story.excerpt}</p>
      <div className="article-byline"><div className="article-author"><span className="avatar" style={story.authorAvatar ? { backgroundImage: `url("${story.authorAvatar}")`, backgroundSize: "cover", color: "transparent" } : undefined}>{story.author[0]}</span><span>{story.author}<small>{story.date ? `${story.date} · ` : ""}{story.days ? `${story.days} days on the road` : "Personal travel story"}</small></span></div></div>
    </header>
    <div className="article-cover">{story.image
      ? <Image src={getStoryImageSrc(story.image)} alt={story.imageAlt || `${story.destination}, ${story.state} travel photograph`} fill priority sizes="(max-width: 900px) 100vw, 900px" />
      : <div className="article-image-placeholder" role="img" aria-label={`Photos for ${story.destination} will be added later`}>Photos coming soon</div>}
    </div>
    <section className="budget-summary" aria-label="Trip budget summary">
      <div><small>{story.tag}{story.days ? ` · ${story.days} days` : ""}</small><strong>{formatBudget(story)}</strong></div>
      <div className="budget-breakdown"><span><b>Trip budget</b>{formatBudget(story)}</span><span><b>Cost status</b>{story.cost === undefined ? "No fixed total" : story.expenseStatus === "actual" ? "Actual" : story.expenseStatus === "partially_estimated" ? "Partially estimated" : "Estimated"}</span><span><b>Destination</b>{story.destination}</span></div>
    </section>
    {story.expenses && <section className="expense-breakdown" aria-label="Trip expense breakdown">{[
      ["Getting there", story.expenses.transportation], ["Accommodation", story.expenses.accommodation], ["Food", story.expenses.food],
      ["Local transport", story.expenses.local_transport], ["Activities", story.expenses.activities], ["Other", story.expenses.miscellaneous],
    ].filter(([, amount]) => Number(amount) > 0).map(([label, amount]) => <div key={String(label)}><span>{label}</span><strong>{formatINR(Number(amount))}</strong></div>)}</section>}
    <div className="article-body">
      {story.content.map((section) => <div key={section.heading}>
        <h2>{section.heading}</h2>
        {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        {section.items && <ul>{section.items.map((item) => <li key={item}>{item}</li>)}</ul>}
      </div>)}
    </div>
  </article>;
}
