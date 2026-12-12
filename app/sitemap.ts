import type { MetadataRoute } from "next";
import { getIndex } from "./content/read";
import { locales } from "./translations";

const baseUrl = "https://alborapp.com";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const lastModified = new Date("2026-07-29");
  const pages: MetadataRoute.Sitemap = ["", "/privacy", "/terms", "/refund", "/support", "/tr", "/en", "/de", "/es"].map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified,
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : path.length === 3 ? 0.8 : 0.5,
  }));
  for (const locale of locales) {
    const index = await getIndex(locale);
    for (const topic of index?.topics ?? []) {
      for (const story of topic.stories) {
        pages.push({ url: `${baseUrl}/${locale}/stories/${story.id}-${story.slug}`, lastModified, changeFrequency: "monthly", priority: 0.7 });
      }
      pages.push({ url: `${baseUrl}/${locale}/topics/${topic.key}`, lastModified, changeFrequency: "monthly", priority: 0.6 });
    }
  }
  return pages;
}
