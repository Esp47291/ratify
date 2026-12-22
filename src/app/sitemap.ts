import type { MetadataRoute } from "next";
import { industryLandings, platformLandings } from "@/lib/landing-data";
import { services } from "@/lib/services-data";

const siteUrl = process.env.SITE_URL ?? "http://localhost:3000";

const staticRoutes = [
  "/",
  "/about",
  "/contacts",
  "/offer",
  "/prices",
  "/privacy",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const routes = [
    ...staticRoutes,
    ...services.map((s) => `/services/${s.slug}`),
    "/industries",
    ...industryLandings.map((x) => `/industries/${x.slug}`),
    "/platforms",
    ...platformLandings.map((x) => `/platforms/${x.slug}`),
  ];

  return routes.map((path) => ({
    url: `${siteUrl}${path}`,
    lastModified,
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : /^\/(services|industries|platforms)/.test(path) ? 0.8 : 0.6,
  }));
}
