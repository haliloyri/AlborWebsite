import { notFound, permanentRedirect } from "next/navigation";
import type { Metadata } from "next";
import { isLocale } from "../../../locale-paths";
import { getStory } from "../../../content/read";
import { alternatesFor, JsonLd, siteUrl } from "../../../content/seo";
import { ContentShell, topicColor } from "../../../content/shell";
import { StoryView } from "../../../content/story-view";

type Params = { params: Promise<{ locale: string; slug: string }> };

async function load(locale: string, slug: string) {
  const id = slug.match(/^(\d+)(?:-.*)?$/)?.[1];
  if (!id || !isLocale(locale)) return null;
  const story = await getStory(locale, Number(id));
  return story && { locale, id, story };
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale, slug } = await params;
  const found = await load(locale, slug);
  if (!found) return {};
  const { story } = found;
  const title = `${story.title} — ${story.book} | Albor`;
  const images = [story.image ?? (locale === "en" ? "/og-en.png" : "/og.png")];
  return {
    title,
    description: story.summary,
    alternates: alternatesFor(story.urls, found.locale),
    openGraph: { title, description: story.summary, type: "article", url: siteUrl + story.urls[found.locale], images },
    twitter: { card: "summary_large_image", title, description: story.summary, images },
  };
}

export default async function StoryPage({ params }: Params) {
  const { locale, slug } = await params;
  const found = await load(locale, slug);
  if (!found) notFound();
  const { id, story } = found;
  if (slug !== `${id}-${story.slug}`) permanentRedirect(story.urls[found.locale]);

  return (
    <ContentShell locale={found.locale} color={topicColor(story.topic)}>
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "Article",
        headline: story.title,
        description: story.summary,
        inLanguage: found.locale,
        isPartOf: { "@type": "Book", name: story.book, author: { "@type": "Person", name: story.author }, datePublished: story.year },
      }} />
      <StoryView locale={found.locale} story={story} />
    </ContentShell>
  );
}
