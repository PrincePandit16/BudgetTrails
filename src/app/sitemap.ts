import type { MetadataRoute } from "next";
import { stories } from "@/lib/stories";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  return [
    { url: origin, changeFrequency: "weekly", priority: 1 },
    { url: `${origin}/explore`, changeFrequency: "daily", priority: 0.9 },
    { url: `${origin}/destinations`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${origin}/calculator`, changeFrequency: "monthly", priority: 0.5 },
    { url: `${origin}/image-credits`, changeFrequency: "yearly", priority: 0.3 },
    ...stories.map((story) => ({ url: `${origin}/stories/${story.slug}`, changeFrequency: "monthly" as const, priority: 0.7 })),
  ];
}
