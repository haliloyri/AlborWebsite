"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { categories } from "./data";
import type { CategoryCopy, HomeCopy, StoryCopy } from "./types";

const two = (n: number) => String(n).padStart(2, "0");
const tint = (color: string) => ({ "--c": color }) as CSSProperties;

function Story({ story, author, image, featured, ui }: { story: StoryCopy; author: string; image: string; featured?: boolean; ui: HomeCopy["cat"] }) {
  return (
    <article className={`st ${featured ? "feat" : ""}`}>
      <figure className="rv"><img src={image} alt={ui.imageAlt.replace("{title}", story.title)} loading="lazy" width="1000" height="750" /></figure>
      <div className="tx rv" style={{ "--i": 1 } as CSSProperties}>
        <p className="src">{story.book} · {author}</p>
        <h3>{story.title}</h3>
        <p className="oz">{story.summary}</p>
        <dl>
          <div className="mesaj"><dt>{ui.message}</dt><dd>{story.message}</dd></div>
          <div className="ders"><dt>{ui.lesson}</dt><dd>{story.lesson}</dd></div>
        </dl>
      </div>
    </article>
  );
}

/* On konu kartı: içindekiler */
export function TopicIndex({ copy, ui }: { copy: CategoryCopy[]; ui: HomeCopy["toc"] }) {
  return (
    <section className="toc" id="topics">
      <div className="wrap">
        <header className="sh rv"><div><h2>{ui.title}</h2><p className="sub">{ui.sub}</p></div><span className="cnt">{ui.count}</span></header>
        <ol>
          {categories.map((category, index) => (
            <li className="rv" style={{ "--c": category.color, "--i": index % 5 } as CSSProperties} key={category.key}>
              <a href={`#topic-${category.key}`}>
                <figure><img src={category.stories[0].image} alt="" loading="lazy" width="1000" height="750" /></figure>
                <span className="tx">
                  <span className="hd"><span className="n">{two(index + 1)}</span><span className="nm">{copy[index].name}</span></span>
                  <span className="tt">{copy[index].stories.map((story) => <span key={story.title}>{story.title}</span>)}</span>
                </span>
              </a>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* Yapışkan konu çubuğu ve on konu bölümü */
export function Topics({ copy, ui }: { copy: CategoryCopy[]; ui: HomeCopy["cat"] }) {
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
    <div>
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
              <header className="ch rv"><span className="no">{two(index + 1)}</span><div><h2>{copy[index].name}</h2><p>{copy[index].desc}</p></div><span className="cnt">{ui.count}</span></header>
              <Story story={copy[index].stories[0]} author={category.stories[0].author} image={category.stories[0].image} featured ui={ui} />
              <div className="pair">
                <Story story={copy[index].stories[1]} author={category.stories[1].author} image={category.stories[1].image} ui={ui} />
                <Story story={copy[index].stories[2]} author={category.stories[2].author} image={category.stories[2].image} ui={ui} />
              </div>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
