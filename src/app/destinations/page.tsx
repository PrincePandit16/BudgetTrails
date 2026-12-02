import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, MapPin } from "lucide-react";
import { formatBudget, getStoryImageSrc, stories } from "@/lib/stories";

export const metadata: Metadata = { title: "Budget travel destinations", description: "Explore affordable places and first-hand travel notes from around India." };

export default function DestinationsPage() {
  const destinations = Array.from(new Map(stories.map((story) => [`${story.destination}-${story.state}`, story])).values());
  return <>
    <div className="page-heading"><div className="eyebrow"><span className="eyebrow-dot" /> One map, a thousand maybes</div><h1>Somewhere to begin.</h1><p>Browse places through the eyes of travellers who have been there, and see what a trip might really cost.</p></div>
    <section className="section section-tint"><div className="section-inner"><div className="destination-grid">
      {destinations.map((destination) => <Link href={`/stories/${destination.slug}`} className="destination-card" key={`${destination.destination}-${destination.state}`}>
        <div className="destination-image">{destination.image
          ? <Image src={getStoryImageSrc(destination.image)} alt={destination.imageAlt || `${destination.destination}, ${destination.state}`} fill sizes="(max-width: 680px) 100vw, 33vw" />
          : <div className="destination-image-placeholder" aria-hidden="true" />}
        </div><div className="destination-content"><span><MapPin size={13} /> {destination.state}</span><h2>{destination.destination}</h2><p>{formatBudget(destination)}{destination.days ? ` · ${destination.days} days` : ""}</p><ArrowUpRight size={16} /></div>
      </Link>)}
    </div></div></section>
  </>;
}
