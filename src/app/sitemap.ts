import type { MetadataRoute } from "next";
import { getAllPosts, formatIsoDate } from "@/data/posts";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://www.netraniscubadive.in";

  // Define static routes with verified last-modified dates, priorities, and change frequencies
  const staticRoutes: Array<{
    route: string;
    lastModified: string;
    priority: number;
    changeFrequency: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";
  }> = [
    { route: "", lastModified: "2026-12-10", priority: 1.0, changeFrequency: "daily" },
    { route: "/netrani-scuba-diving", lastModified: "2026-12-06", priority: 0.95, changeFrequency: "weekly" },
    { route: "/scuba-diving-murudeshwar", lastModified: "2026-12-14", priority: 0.95, changeFrequency: "weekly" },
    { route: "/intro-scuba-diving", lastModified: "2026-12-05", priority: 0.95, changeFrequency: "weekly" },
    { route: "/bulk-scuba-booking", lastModified: "2026-11-29", priority: 0.85, changeFrequency: "weekly" },
    { route: "/contact", lastModified: "2026-11-29", priority: 0.9, changeFrequency: "weekly" },
    { route: "/how-to-reach-murudeshwar", lastModified: "2026-12-05", priority: 0.85, changeFrequency: "monthly" },
    { route: "/gallery", lastModified: "2026-11-19", priority: 0.8, changeFrequency: "monthly" },
    { route: "/team", lastModified: "2026-11-29", priority: 0.8, changeFrequency: "monthly" },
    { route: "/blog", lastModified: "2026-12-14", priority: 0.85, changeFrequency: "daily" },
    { route: "/privacy-policy", lastModified: "2026-11-13", priority: 0.3, changeFrequency: "yearly" },
    { route: "/terms", lastModified: "2026-11-29", priority: 0.3, changeFrequency: "yearly" },
  ];

  const staticSitemaps = staticRoutes.map((item) => ({
    url: `${baseUrl}${item.route}`,
    lastModified: item.lastModified,
    changeFrequency: item.changeFrequency,
    priority: item.priority,
  }));

  // Dynamic blog routes from full list of posts using each article's actual date
  const allPosts = getAllPosts();
  const blogSitemaps = allPosts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: formatIsoDate(post.date),
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  return [...staticSitemaps, ...blogSitemaps];
}
