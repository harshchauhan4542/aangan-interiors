import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";
import { projects } from "@/lib/projects";
import { articles } from "@/lib/journal";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/projects", "/services", "/about", "/contact", "/journal"].map((path) => ({
    url: `${SITE.url}${path}`,
    changeFrequency: "monthly" as const,
    priority: path === "" ? 1 : 0.8,
  }));
  const work = projects.map((p) => ({ url: `${SITE.url}/projects/${p.slug}`, changeFrequency: "yearly" as const, priority: 0.7 }));
  const posts = articles.map((a) => ({ url: `${SITE.url}/journal/${a.slug}`, lastModified: a.date, changeFrequency: "yearly" as const, priority: 0.6 }));
  return [...pages, ...work, ...posts];
}
