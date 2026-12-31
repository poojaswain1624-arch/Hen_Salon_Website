import type { MetadataRoute } from "next";
import { cacheLife } from "next/cache";
import { siteConfig } from "@/data/site";

const ROUTES = [
  { path: "", priority: 1.0 },
  { path: "/about", priority: 0.8 },
  { path: "/services", priority: 0.9 },
  { path: "/services/hair", priority: 0.9 },
  { path: "/services/eyelashes", priority: 0.9 },
  { path: "/services/nails", priority: 0.9 },
  { path: "/services/permanent-makeup", priority: 0.8 },
  { path: "/services/korean-colour-analysis", priority: 0.9 },
  { path: "/packages", priority: 0.8 },
  { path: "/book", priority: 0.95 },
  { path: "/contact", priority: 0.8 },
  { path: "/privacy-policy", priority: 0.3 },
  { path: "/terms", priority: 0.3 },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  "use cache";
  cacheLife("max");

  const now = new Date();
  return ROUTES.map((route) => ({
    url: `${siteConfig.domain}${route.path}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: route.priority,
  }));
}
