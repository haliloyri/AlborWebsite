"use client";

import { useEffect, useState, useSyncExternalStore, type CSSProperties } from "react";

export type Bubble = { kind: "message" | "lesson"; label: string; text: string };

const SHOW_MS = 5600;

/* Sayfa açılışında bir kez çekilen rastgele sayı. Sunucuda yok (null): ilk çizim sunucuyla aynı kalır, tarayıcı sonra kendi sayısını kullanır. */
let seed: number | null = null;
const clientSeed = () => (seed ??= Math.random());
const serverSeed = () => null;
const never = () => () => {};

/* Uçuşan görseller, kendi sütunlarında durur; metnin üstüne gelmez. [görsel, eğim derece, süre sn, gecikme sn] */
const FLOATERS = {
  left: [["/stories/sm/01.webp", -7, 7, 0], ["/stories/sm/11.webp", 6, 8, -2], ["/stories/sm/17.webp", -5, 9, -4]],
  right: [["/stories/sm/14.webp", 7, 8, -3], ["/stories/sm/07.webp", -6, 7, -5], ["/stories/sm/26.webp", 5, 9, -1]],
} as const;

function Floaters({ side }: { side: keyof typeof FLOATERS }) {
  return (
    <div className={`fcol ${side}`} aria-hidden="true">
      {FLOATERS[side].map(([src, r, d, s]) => (
        <img className="fl" src={src} alt="" width="200" height="150" style={{ "--r": `${r}deg`, "--d": `${d}s`, "--s": `${s}s` } as CSSProperties} key={src} />
      ))}
    </div>
  );
}

/* Ana ekranın tepesi: sabit başlık ve açıklama, başlığın altında her açılışta rastgele bir slogan, üstünde sırayla gelen mesaj ve ders balonu, iki yanda uçuşan hikâye görselleri.
   bubbles hikâye hikâye sıralıdır: önce mesajı, sonra dersi. */
export function HeroStage({ title, lead, slogans, bubbles, primary, secondary }: { title: string; lead: string; slogans: string[]; bubbles: Bubble[]; primary: string; secondary: string }) {
  const random = useSyncExternalStore(never, clientSeed, serverSeed);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (!bubbles.length) return;
    const interval = setInterval(() => setTick((now) => now + 1), SHOW_MS);
    return () => clearInterval(interval);
  }, [bubbles]);

  /* Sunucu ilk sloganı yazar; tarayıcıda rastgelesi seçilir. Seçilene dek gizli (page.tsx'in .js sınıfıyla). */
  const slogan = random === null ? null : slogans[Math.floor(random * slogans.length)];
  /* Rastgele bir hikâyenin mesajından başlar, sonra sırayla ilerler. */
  const at = random === null || !bubbles.length ? null : (Math.floor(random * (bubbles.length / 2)) * 2 + tick) % bubbles.length;
  const bubble = at === null ? null : bubbles[at];

  return (
    <section className="stage" aria-labelledby="hero-title">
      <Floaters side="left" />
      <div className="stage-copy">
        <div className="slot" aria-hidden="true">
          {bubble && <p className={`bub ${bubble.kind}`} key={at}><b>{bubble.label}</b>{bubble.text}</p>}
        </div>
        <h1 id="hero-title">{title.split("~~").map((part, i) => (i % 2 ? <s key={i}>{part}</s> : part))}</h1>
        <p className={`slogan ${slogan ? "" : "s-wait"}`}>{slogan ?? slogans[0]}</p>
        <p className="lead">{lead}</p>
        <div className="stage-cta">
          <a className="btn" href="#download">{primary}</a><a className="more" href="#topics">{secondary}</a>
        </div>
      </div>
      <Floaters side="right" />
    </section>
  );
}
