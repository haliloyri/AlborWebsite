"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import "./home.css";
import { categories, dayPick, endPick, heroPicks, homeLocales } from "./home/data";
import { EndCards } from "./home/end-cards";
import { HeroCard } from "./home/hero-card";
import { TopicIndex, Topics } from "./home/topics";
import { homePath, localizedPath } from "./locale-paths";
import { siteConfig } from "./site-config";
import { localeLabels, locales, translations, type Locale } from "./translations";
import { WaitlistForm } from "./waitlist-form";

const appScreens = ["onboarding", "home", "story-detail", "library", "progress"] as const;
const two = (n: number) => String(n).padStart(2, "0");
const delay = (i: number) => ({ "--i": i }) as CSSProperties;

function Logo() {
  return <><img src="/albor-brand-mark-v2.png" alt="" width="40" height="40" />Albor</>;
}

function StoreIcon({ store }: { store: "apple" | "google-play" }) {
  if (store === "apple") {
    return (
      <svg className="store-icon store-icon-apple" viewBox="0 0 24 24" aria-hidden="true">
        <path fill="currentColor" d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.79 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.53 4.1ZM12.03 7.25C11.88 5.02 13.69 3.18 15.77 3c.29 2.58-2.34 4.5-3.74 4.25Z" />
      </svg>
    );
  }

  return (
    <svg className="store-icon store-icon-google-play" viewBox="0 0 24 24" aria-hidden="true">
      <path fill="#00d7fe" d="M3.37 2.27c-.24.28-.37.7-.37 1.22v17.02c0 .52.13.94.37 1.22l.06.06L12.96 12v-.23L3.43 2.21l-.06.06Z" />
      <path fill="#ffce00" d="m16.14 15.2-3.18-3.2v-.23l3.18-3.2.07.04 3.77 2.15c1.08.61 1.08 1.62 0 2.24l-3.77 2.16-.07.04Z" />
      <path fill="#00f076" d="m16.21 15.16-3.25-3.28-9.59 9.85c.36.38.94.43 1.61.05l11.23-6.62Z" />
      <path fill="#f63448" d="M16.21 8.61 4.98 2c-.67-.39-1.25-.33-1.61.05l9.59 9.83 3.25-3.27Z" />
    </svg>
  );
}

function StoreBadges({ locale, inverse = false }: { locale: Locale; inverse?: boolean }) {
  const copy = translations[locale].store;
  const stores = [
    { id: "apple" as const, label: "App Store", overline: copy.appStoreOverline },
    { id: "google-play" as const, label: "Google Play", overline: copy.googlePlayOverline },
  ];
  return (
    <div className={`store-badges ${inverse ? "inverse" : ""}`} aria-label={copy.aria}>
      {stores.map((store) => (
        <button className="store-badge" key={store.label} title={copy.coming} disabled aria-disabled="true">
          <StoreIcon store={store.id} />
          <span><small>{store.overline}</small><strong>{store.label}</strong></span>
        </button>
      ))}
    </div>
  );
}

export default function Home({ initialLocale = siteConfig.defaultLocale }: { initialLocale?: Locale }) {
  const [locale] = useState<Locale>(initialLocale);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const root = useRef<HTMLElement>(null);
  const copy = translations[locale];
  const { ui, categories: topics } = homeLocales[locale];
  const screens = siteConfig.screenshots[locale];

  const storyAt = ([c, s]: readonly [number, number]) => {
    const story = topics[c].stories[s];
    const meta = categories[c].stories[s];
    return { ...story, image: meta.image, alt: ui.cat.imageAlt.replace("{title}", story.title), category: topics[c].name, source: `${story.book} · ${meta.author}`, color: categories[c].color };
  };
  const heroStories = heroPicks.map((pick, index) => ({ ...storyAt(pick), question: ui.hero.questions[index] }));
  const dayStory = storyAt(dayPick);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  /* Kaydırınca beliren öğeler. Sınıf yalnız JS çalışınca eklenir; JS yoksa içerik görünür kalır. */
  useEffect(() => {
    const main = root.current;
    if (!main) return;
    main.classList.add("js");
    const reveal = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add("shown"); reveal.unobserve(entry.target); }
    }), { rootMargin: "0px 0px -8% 0px" });
    main.querySelectorAll(".rv").forEach((element) => reveal.observe(element));
    return () => reveal.disconnect();
  }, []);

  const changeLocale = (next: Locale) => {
    if (next !== locale) window.location.assign(homePath(next));
  };

  return (
    <main className="home" ref={root} id="top">
      <a className="strip" href="#download">{ui.strip.text} <u>{ui.strip.link}</u></a>

      <header className="top wrap">
        <a className="logo" href={`${homePath(locale)}#top`} aria-label="Albor"><Logo /></a>
        <nav aria-label={copy.nav.aria}>
          <a href="#topics">{ui.nav.topics}</a><a href="#cards">{ui.nav.cards}</a><a href="#app">{ui.nav.app}</a><a href="#day">{ui.nav.day}</a><a href="#faq">{copy.nav.faq}</a>
        </nav>
        <select className="lang" value={locale} onChange={(event) => changeLocale(event.target.value as Locale)} aria-label={copy.nav.language}>
          {locales.map((item) => <option value={item} key={item}>{localeLabels[item]}</option>)}
        </select>
        <a className="btn" href="#download">{ui.nav.cta}</a>
      </header>

      <section className="hero wrap">
        <div>
          <p className="kicker">{ui.hero.kicker}</p>
          <h1>{ui.hero.titleStart} <s>{ui.hero.struck}</s> <em>{ui.hero.em}</em> {ui.hero.titleEnd}</h1>
          <p className="lead">{ui.hero.lead}</p>
          <a className="btn" href="#download">{ui.hero.primary}</a><a className="more" href="#topics">{ui.hero.secondary}</a>
          <p className="facts">{ui.hero.facts.map(([bold, text]) => <span key={bold + text}>{bold && <b>{bold} </b>}{text}</span>)}</p>
        </div>
        <HeroCard picks={heroStories} label={ui.hero.sampleLabel} aria={ui.hero.sampleAria} questionLabel={ui.hero.questionLabel} />
      </section>

      <TopicIndex copy={topics} ui={ui.toc} />
      <Topics copy={topics} ui={ui.cat} />
      <EndCards ui={ui.end} sample={storyAt(endPick)} />

      <section className="app" id="app">
        <div className="wrap">
          <header className="sh rv"><div><h2>{ui.app.title}</h2><p className="sub">{ui.app.sub}</p></div><span className="cnt">{ui.app.count}</span></header>
          <div className="screens">
            {ui.app.screens.map((screen, index) => (
              <div className="ph rv" style={delay(index)} key={screen.title}>
                <div className="fr"><img src={screens[appScreens[index]]} alt={screen.alt} loading="lazy" width="1206" height="2622" /></div>
                <div className="hd"><i>{two(index + 1)}</i><b>{screen.title}</b></div>
                <span>{screen.body}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="day" id="day" style={{ "--c": dayStory.color } as CSSProperties}>
        <div className="wrap">
          <header className="sh rv"><div><h2>{ui.day.title}</h2><p className="sub">{ui.day.sub}</p></div><span className="cnt">{ui.day.count}</span></header>
          <div className="daygrid">
            <article className="endstory rv">
              <div className="lbl"><span>{ui.day.storyLabel}</span><span>{dayStory.category}</span></div>
              <figure><img src={dayStory.image} alt={dayStory.alt} loading="lazy" width="1200" height="896" /></figure>
              <p className="src">{dayStory.source}</p>
              <h3>{dayStory.title}</h3>
              <p className="oz">{dayStory.summary}</p>
            </article>
            <ol className="mom">
              {ui.day.moments.map((moment, index) => (
                <li className="rv" style={delay(index)} key={moment.time}>
                  <time>{moment.time}</time>
                  <div>
                    <b>{moment.title}</b>
                    <p>{moment.body}</p>
                    {index === 1 && <p className="ders"><span>{ui.day.lessonLabel}</span>{dayStory.lesson}</p>}
                    {index === 2 && <p className="say">{ui.day.said}</p>}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="faq" id="faq">
        <div className="wrap">
          <header className="sh rv"><div><h2>{copy.faq.titleStart} <em>{copy.faq.titleEm}</em></h2><p className="sub">{copy.faq.body}</p></div><span className="cnt">{copy.faq.kicker}</span></header>
          <div className="acc">
            {copy.faq.items.map(([question, answer], index) => (
              <div className={`qa ${openFaq === index ? "open" : ""}`} key={question}>
                <button aria-expanded={openFaq === index} onClick={() => setOpenFaq(openFaq === index ? null : index)}><i>{two(index + 1)}</i><span>{question}</span><b aria-hidden="true">+</b></button>
                <div className="ans"><p>{answer}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="comm" id="community">
        <div className="wrap">
          <div className="cbox rv">
            <div>
              <p className="lbl">{copy.community.eyebrow}</p>
              <h2>{copy.community.titleStart} <em>{copy.community.titleEm}</em></h2>
              <p>{copy.community.body}</p>
            </div>
            <div>
              <a className="btn" href={siteConfig.communityUrl} target="_blank" rel="noreferrer">{copy.community.button} <span aria-hidden="true">↗</span></a>
              <small>{copy.community.note}</small>
            </div>
          </div>
        </div>
      </section>

      <section className="join" id="download">
        <div className="wrap">
          <div className="jbox rv">
            <img src="/albor-brand-mark-v2.png" alt="" width="132" height="132" />
            <div>
              <p className="lbl">{copy.download.eyebrow}</p>
              <h2>{copy.download.titleStart} <em>{copy.download.titleEm}</em></h2>
              <p>{copy.download.body}</p>
              <WaitlistForm locale={locale} copy={copy.waitlist} />
              <StoreBadges locale={locale} inverse />
            </div>
          </div>
        </div>
      </section>

      <footer>
        <div className="wrap">
          <div className="ft">
            <div><a className="logo" href={`${homePath(locale)}#top`} aria-label="Albor"><Logo /></a><p className="tag">{ui.footer.tagline}</p><p className="lbl">{copy.footer.coming}</p><StoreBadges locale={locale} /></div>
            <div><p className="lbl">{ui.footer.topics}</p><nav className="fcats" aria-label={ui.footer.topics}>{categories.map((category, index) => <a href={`#topic-${category.key}`} style={{ "--c": category.color } as CSSProperties} key={category.key}><i>{two(index + 1)}</i>{topics[index].name}</a>)}</nav></div>
            <div><p className="lbl">{ui.footer.page}</p><nav aria-label={ui.footer.page}><a href="#cards">{ui.nav.cards}</a><a href="#app">{ui.nav.app}</a><a href="#day">{ui.nav.day}</a><a href="#faq">{copy.nav.faq}</a><a href="#community">{copy.nav.community}</a></nav></div>
          </div>
          <div className="fb"><span>© {new Date().getFullYear()} Albor</span><span className="legal"><a href={localizedPath("/privacy", locale)}>{copy.legal.privacy}</a><a href={localizedPath("/terms", locale)}>{copy.legal.terms}</a><a href={localizedPath("/refund", locale)}>{copy.legal.refund}</a><a href={localizedPath("/support", locale)}>{copy.legal.support}</a></span></div>
        </div>
      </footer>
    </main>
  );
}
