import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { formatINR, stories } from "@/lib/stories";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return stories.map((story) => ({ slug: story.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const story = stories.find((item) => item.slug === slug);
  return story ? {
    title: story.title,
    description: story.excerpt,
    alternates: { canonical: `/stories/${story.slug}` },
    openGraph: { title: story.title, description: story.excerpt, images: [story.image], type: "article" },
  } : { title: "Story not found" };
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
      <div className="article-byline"><div className="article-author"><span className="avatar" style={story.authorAvatar ? { backgroundImage: `url("${story.authorAvatar}")`, backgroundSize: "cover", color: "transparent" } : undefined}>{story.author[0]}</span><span>{story.author}<small>{story.date} · {story.days} days on the road</small></span></div></div>
    </header>
    <div className="article-cover"><Image src={story.image} alt={`${story.destination}, ${story.state} travel photograph`} fill priority sizes="(max-width: 900px) 100vw, 900px" /></div>
    <section className="budget-summary" aria-label="Trip budget summary">
      <div><small>{story.tag} · {story.days} days</small><strong>{formatINR(story.cost)}</strong></div>
      <div className="budget-breakdown"><span><b>Per traveller</b>{formatINR(story.cost)}</span><span><b>Cost status</b>{story.expenseStatus === "actual" ? "Actual" : story.expenseStatus === "partially_estimated" ? "Partially estimated" : "Estimated"}</span><span><b>Destination</b>{story.destination}</span></div>
    </section>
    {story.expenses && <section className="expense-breakdown" aria-label="Trip expense breakdown">{[
      ["Getting there", story.expenses.transportation], ["Accommodation", story.expenses.accommodation], ["Food", story.expenses.food],
      ["Local transport", story.expenses.local_transport], ["Activities", story.expenses.activities], ["Other", story.expenses.miscellaneous],
    ].filter(([, amount]) => Number(amount) > 0).map(([label, amount]) => <div key={String(label)}><span>{label}</span><strong>{formatINR(Number(amount))}</strong></div>)}</section>}
    <div className="article-body">
      {story.isSample && <p className="disclaimer">Illustrative sample story. Figures are not verified trip expenses.</p>}
      {story.content.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
      <h2>A few things I&apos;d keep in mind</h2>
      <p>Travel costs change with the season and the choices you make. Check current transport and accommodation prices before you go, and leave a little room in your budget for the unexpected.</p>
    </div>
  </article>;
}
