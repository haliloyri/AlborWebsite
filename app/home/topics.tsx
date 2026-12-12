"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { contentUi } from "../content/ui";
import type { Locale } from "../translations";
import { categories } from "./data";
import type { CategoryCopy, HomeCopy, StoryCopy } from "./types";

const tint = (color: string) => ({ "--c": color }) as CSSProperties;

function Story({ locale, story, author, image, storyId, featured, ui }: { locale: Locale; story: StoryCopy; author: string; image: string; storyId?: number; featured?: boolean; ui: HomeCopy["cat"] }) {
  return (
    <article className={`st ${featured ? "feat" : ""}`}>
      <figure className="rv"><img src={image} alt={ui.imageAlt.replace("{title}", story.title)} loading="lazy" width="1000" height="750" /></figure>
      <div className="tx rv" style={{ "--i": 1 } as CSSProperties}>
        <p className="src">{story.book} · {author}</p>
        <h3>{storyId ? <a href={`/${locale}/stories/${storyId}`}>{story.title}</a> : story.title}</h3>
        <p className="oz">{story.summary}</p>
        <dl>
          <div className="mesaj"><dt>{ui.message}</dt><dd>{story.message}</dd></div>
          <div className="ders"><dt>{ui.lesson}</dt><dd>{story.lesson}</dd></div>
        </dl>
      </div>
    </article>
  );
}

/* Bölüm başlığı, yapışkan konu çubuğu ve on konu. Ana sayfada konu başına tek hikâye durur; diğerleri konu sayfasında. */
export function Topics({ locale, copy, head, ui }: { locale: Locale; copy: CategoryCopy[]; head: HomeCopy["toc"]; ui: HomeCopy["cat"] }) {
  const [active, setActive] = useState("");
  const bar = useRef<HTMLDivElement>(null);
  const main = useRef<HTMLDivElement>(null);
  const progress = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const spy = new IntersectionObserver((entries) => entries.forEach((entry) => { if (entry.isIntersecting) setActive(entry.target.id); }), { rootMargin: "-45% 0px -50% 0px" });
    main.current?.querySelectorAll(".cat").forEach((section) => spy.observe(section));
    const onScroll = () => {
      if (!main.current || !progress.current) return;
      const rect = main.current.getBoundingClientRect();
      progress.current.style.transform = `scaleX(${Math.max(0, Math.min(1, -rect.top / (rect.height - window.innerHeight * 0.5)))})`;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { spy.disconnect(); window.removeEventListener("scroll", onScroll); };
  }, []);

  useEffect(() => {
    const box = bar.current;
    const link = box?.querySelector<HTMLAnchorElement>("a.on");
    if (box && link) box.scrollTo({ left: link.offsetLeft - box.clientWidth / 2 + link.clientWidth / 2, behavior: "smooth" });
  }, [active]);

  return (
    <div id="topics">
      <div className="wrap tophead"><header className="sh rv"><div><h2>{head.title}</h2><p className="sub">{head.sub}</p></div></header></div>
      <div className="bar">
        <div className="wrap in" ref={bar}>
          {categories.map((category, index) => <a className={active === `topic-${category.key}` ? "on" : ""} href={`#topic-${category.key}`} style={tint(category.color)} key={category.key}>{copy[index].name}</a>)}
          <span className="prog" ref={progress} />
        </div>
      </div>
      <div ref={main}>
        {categories.map((category, index) => (
          <section className={`cat ${index % 2 ? "flip" : ""}`} id={`topic-${category.key}`} style={tint(category.color)} key={category.key}>
            <div className="wrap">
              <header className="ch rv"><div><h2>{copy[index].name}</h2><p>{copy[index].desc}</p></div><a className="all" href={`/${locale}/topics/${category.topic}`}>{contentUi[locale].moreInTopic} →</a></header>
              <Story locale={locale} story={copy[index].stories[0]} author={category.stories[0].author} image={category.stories[0].image} storyId={category.stories[0].storyId} featured ui={ui} />
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
