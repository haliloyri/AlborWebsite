"use client";

import { useEffect, useState, type KeyboardEvent, type ReactNode } from "react";
import type { HomeCopy } from "./types";

type Sample = { image: string; alt: string; category: string; source: string; title: string; summary: string };

/* "Her hikâye dört kartla biter": solda örnek hikâye, sağda sırayla öne çıkan dört kart. */
export function EndCards({ ui, sample }: { ui: HomeCopy["end"]; sample: Sample }) {
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  const [context, setContext] = useState(0);

  useEffect(() => {
    if (!auto) return;
    const timer = setInterval(() => setActive((value) => (value + 1) % 4), 3600);
    return () => clearInterval(timer);
  }, [auto]);

  const card = (index: number, kind: string, name: string, note: string, body: ReactNode) => {
    const select = () => { setAuto(false); setActive(index); };
    const onKey = (event: KeyboardEvent) => { if (event.target === event.currentTarget && (event.key === "Enter" || event.key === " ")) { event.preventDefault(); select(); } };
    return (
      <div className={`kc k-${kind} ${active === index ? "on" : ""}`} tabIndex={0} onClick={select} onKeyDown={onKey}>
        <div className="hd"><i>0{index + 1}</i><b>{name}</b></div>
        <small>{note}</small>
        {body}
      </div>
    );
  };

  const current = ui.use.contexts[context];

  return (
    <section className="end" id="cards">
      <div className="wrap">
        <h2 className="rv">{ui.title}</h2>
        <p className="sub rv">{ui.sub}</p>
        <div className="endgrid">
          <article className="endstory rv">
            <div className="lbl"><span>{ui.sampleLabel}</span><span>{sample.category}</span></div>
            <figure><img src={sample.image} alt={sample.alt} loading="lazy" width="1200" height="896" /></figure>
            <p className="src">{sample.source}</p>
            <h3>{sample.title}</h3>
            <p className="oz">{sample.summary}</p>
            <p className="then">{ui.then}</p>
          </article>
          <div className="cards">
            {card(0, "ders", ui.lesson.name, ui.lesson.note, <span className="body">{ui.lesson.body}</span>)}
            {card(1, "dusun", ui.reflect.name, ui.reflect.note, <span className="body">{ui.reflect.body}</span>)}
            {card(2, "sohbet", ui.use.name, ui.use.note, (
              <>
                <div className="tabs">
                  {ui.use.contexts.map((item, index) => <button className={context === index ? "on" : ""} aria-pressed={context === index} onClick={() => setContext(index)} key={item.tab}>{item.tab}</button>)}
                </div>
                <p className="sit">{current.situation}</p>
                <p className="say" key={context}>{current.line}</p>
              </>
            ))}
            {card(3, "cep", ui.pocket.name, ui.pocket.note, <span className="body">{ui.pocket.body}</span>)}
          </div>
        </div>
      </div>
    </section>
  );
}
