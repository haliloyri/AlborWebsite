import type { Locale } from "../translations";
import type { StoryCardData } from "./types";
import { contentUi } from "./ui";

/* Topic page card; class names match the home page Story component. */
export function StoryCard({ locale, story }: { locale: Locale; story: StoryCardData }) {
  const ui = contentUi[locale];
  return (
    <article className={story.image ? "st pic" : "st"}>
      {story.image && <figure><img src={story.image} alt={story.title} loading="lazy" width="1000" height="750" /></figure>}
      <div className="tx">
        <p className="src">{story.book} · {story.author}</p>
        <h3><a href={`/${locale}/stories/${story.id}-${story.slug}`}>{story.title}</a></h3>
        <p className="oz">{story.summary}</p>
        <dl>
          <div className="mesaj"><dt>{ui.message}</dt><dd>{story.message}</dd></div>
          <div className="ders"><dt>{ui.lesson}</dt><dd>{story.lessonTitle}</dd></div>
        </dl>
      </div>
    </article>
  );
}
