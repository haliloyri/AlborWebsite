import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { isLocale } from "../../../locale-paths";
import { categories, homeLocales } from "../../../home/data";
import { getIndex } from "../../../content/read";
import { alternatesFor, siteUrl } from "../../../content/seo";
import { ContentShell, topicColor } from "../../../content/shell";
import { TopicView } from "../../../content/topic-view";

type Params = { params: Promise<{ locale: string; key: string }> };

async function load(locale: string, key: string) {
  if (!isLocale(locale)) return null;
  const topic = (await getIndex(locale))?.topics.find((t) => t.key === key);
  if (!topic) return null;
  const description = homeLocales[locale].categories[categories.findIndex((c) => c.topic === key)].desc;
  return { locale, topic, description };
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale, key } = await params;
  const found = await load(locale, key);
  if (!found) return {};
  const title = `${found.topic.name} — Albor`;
  const images = [locale === "en" ? "/og-en.png" : "/og.png"];
  const urls = { tr: `/tr/topics/${key}`, en: `/en/topics/${key}`, es: `/es/topics/${key}`, de: `/de/topics/${key}` };
  return {
    title,
    description: found.description,
    alternates: alternatesFor(urls, found.locale),
    openGraph: { title, description: found.description, type: "website", url: siteUrl + urls[found.locale], images },
    twitter: { card: "summary_large_image", title, description: found.description, images },
  };
}

export default async function TopicPage({ params }: Params) {
  const { locale, key } = await params;
  const found = await load(locale, key);
  if (!found) notFound();

  return (
    <ContentShell locale={found.locale} color={topicColor(key)}>
      <TopicView locale={found.locale} topic={found.topic} description={found.description} />
    </ContentShell>
  );
}
