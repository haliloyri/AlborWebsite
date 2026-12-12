import type { Locale } from "../translations";
import type { LocaleIndex } from "./types";
import { StoryCard } from "./story-card";
import { contentUi } from "./ui";

export function TopicView({ locale, topic, description }: { locale: Locale; topic: LocaleIndex["topics"][number]; description: string }) {
  const ui = contentUi[locale];
  return (
    <div className="topic">
      <nav className="crumbs" aria-label={ui.crumbs}><a href={`/${locale}`}>{ui.home}</a><span aria-hidden="true">›</span><span aria-current="page">{topic.name}</span></nav>
      <header className="thead">
        <h1>{topic.name}</h1>
        <p className="oz">{description}</p>
      </header>
      <div className="cards">
        {topic.stories.map((story) => <StoryCard locale={locale} story={story} key={story.id} />)}
      </div>
    </div>
  );
}
