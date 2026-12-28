import type { MetadataRoute } from "next";
import { getPostsByLocale } from "@/lib/posts";

const BASE_URL = "https://www.roarion.me";

const STATIC_PAGES = [
  { path: "", priority: 1.0, changeFrequency: "weekly" as const },
  { path: "/about", priority: 0.8, changeFrequency: "monthly" as const },
  { path: "/about/en", priority: 0.8, changeFrequency: "monthly" as const },
  { path: "/about/ja", priority: 0.8, changeFrequency: "monthly" as const },
  { path: "/articles", priority: 0.9, changeFrequency: "weekly" as const },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const staticEntries = STATIC_PAGES.map(({ path, priority, changeFrequency }) => ({
    url: `${BASE_URL}${path}`,
    lastModified: new Date(),
    changeFrequency,
    priority,
  }));

  const postEntries = getPostsByLocale("ko").map((post) => ({
    url: `${BASE_URL}/articles/${encodeURIComponent(post.slug)}`,
    lastModified: new Date(post.date),
    changeFrequency: "never" as const,
    priority: 0.6,
  }));

  return [...staticEntries, ...postEntries];
}
