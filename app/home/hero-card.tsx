"use client";

import { useEffect, useState, type CSSProperties } from "react";

export type HeroPick = { image: string; alt: string; category: string; source: string; title: string; question: string };

const DURATION = 5200;

/* Hero'nun sağındaki kart: örnek hikâyeler sırayla döner, her biri kendi sorusuyla. */
export function HeroCard({ picks, label, aria, questionLabel }: { picks: HeroPick[]; label: string; aria: string; questionLabel: string }) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => setCurrent((current + 1) % picks.length), DURATION);
    return () => clearTimeout(timer);
  }, [current, picks.length]);

  const pick = picks[current];

  return (
    <div className="today" aria-label={aria}>
      <div className="lbl"><span>{label}</span><span>{pick.category}</span></div>
      <div className="shots">
        {picks.map((item, index) => <img className={index === current ? "on" : ""} src={item.image} alt={item.alt} key={item.image} />)}
      </div>
      <div className="cap" key={current}>
        <p className="src">{pick.source}</p>
        <h3>{pick.title}</h3>
        <p className="q"><span>{questionLabel}</span>{pick.question}</p>
      </div>
      <div className="bars" style={{ "--dur": `${DURATION}ms` } as CSSProperties}>
        {picks.map((item, index) => (
          <button className={index === current ? "on" : index < current ? "done" : ""} aria-label={item.title} aria-current={index === current} onClick={() => setCurrent(index)} key={`${item.image}-${index === current ? current : "idle"}`}><i /></button>
        ))}
      </div>
    </div>
  );
}
