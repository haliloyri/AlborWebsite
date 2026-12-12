import type { ReactNode } from "react";
import type { Locale } from "../translations";
import type { Block, Run, StoryData } from "./types";
import { contentUi } from "./ui";

export function Runs({ runs }: { runs: Run[] }) {
  return runs.map((run, i) => {
    let node: ReactNode = run.text;
    if (run.italic) node = <em>{node}</em>;
    if (run.bold) node = <strong>{node}</strong>;
    if (run.mark) node = <mark>{node}</mark>;
    return <span key={i}>{node}</span>;
  });
}

/* Narrative blocks; consecutive bullets share one list. */
export function Blocks({ blocks }: { blocks: Block[] }) {
  const out: ReactNode[] = [];
  for (let i = 0; i < blocks.length; i++) {
    const block = blocks[i];
    if (block.type === "bullet") {
      const items: Run[][] = [];
      while (blocks[i]?.type === "bullet") items.push((blocks[i++] as { runs: Run[] }).runs);
      i--;
      out.push(<ul key={i}>{items.map((runs, j) => <li key={j}><Runs runs={runs} /></li>)}</ul>);
    } else if (block.type === "contrast") {
      out.push(<div className="contrast" key={i}><p>{block.before}</p><span aria-hidden="true">→</span><p>{block.after}</p></div>);
    } else if (block.type === "highlight") {
      out.push(<p className="hl" key={i}><mark><Runs runs={block.runs} /></mark></p>);
    } else if (block.type === "quote") {
      out.push(<blockquote key={i}><p><Runs runs={block.runs} /></p></blockquote>);
    } else {
      out.push(<p key={i}><Runs runs={block.runs} /></p>);
    }
  }
  return out;
}

function Lock() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
      <rect x="5" y="11" width="14" height="10" rx="2" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M8 11V7a4 4 0 0 1 8 0v4" fill="none" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

export function StoryView({ locale, story }: { locale: Locale; story: StoryData }) {
  const ui = contentUi[locale];
  const topicHref = `/${locale}/topics/${story.topic}`;
  const locked = [ui.lockedReflect, ui.lockedUse, ui.lockedListen];
  const cue = <span className="sr-only"> ({ui.inAppOnly})</span>;
  return (
    <article className="story">
      <nav className="crumbs" aria-label={ui.crumbs}><a href={`/${locale}`}>{ui.home}</a><span aria-hidden="true">›</span><a href={topicHref}>{story.topicName}</a></nav>
      <header className={story.image ? "shead pic" : "shead"}>
        <div>
          <p className="src"><a href={topicHref}>{story.book} · {story.author}</a></p>
          <h1>{story.title}</h1>
          <p className="oz">{story.summary}</p>
        </div>
        {story.image && <figure><img src={story.image} alt={story.title} width="1200" height="896" /></figure>}
      </header>
      <section className="takeaway">
        <div className="mesaj"><p className="k">{ui.message}</p><p className="v">{story.message}</p></div>
        <div className="ders"><p className="k">{ui.lesson}</p><h2>{story.lessonTitle}</h2><p className="b"><Runs runs={story.lessonBody} /></p></div>
      </section>
      <section className="narrative">
        <h2 className="rule">{ui.story}</h2>
        <Blocks blocks={story.blocks} />
      </section>
      <section className="in-app">
        <h2 className="rule">{ui.inApp}</h2>
        <ul>
          {locked.map((name) => <li className="locked" key={name}><Lock />{name}{cue}</li>)}
          {story.moreLessons.map((title) => <li className="locked" key={title}><Lock /><span className="k">{ui.lockedLesson}</span>{title}{cue}</li>)}
        </ul>
        <a className="btn" href={`/${locale}#download`}>{ui.join}</a>
      </section>
      <a className="more" href={topicHref}>{ui.moreInTopic} →</a>
    </article>
  );
}
