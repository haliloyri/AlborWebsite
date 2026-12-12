"use client";

import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import "./home.css";
import { homeLocales } from "./home/data";
import { LangSelect } from "./lang-select";
import { legalCopy, type LegalPageKind } from "./legal-copy";
import { refundCopy } from "./refund/copy";
import { homePath, localizedPath } from "./locale-paths";
import { translations, type Locale } from "./translations";
import { useScrolled } from "./use-scrolled";

const routes: Record<LegalPageKind, string> = {
  privacy: "/privacy",
  support: "/support",
  terms: "/terms",
  deletion: "/data-deletion",
};

function Logo() {
  return <><img src="/albor-brand-mark-v2.png" alt="" width="40" height="40" />Albor</>;
}

function routeFor(kind: LegalPageKind, locale: Locale) {
  return localizedPath(routes[kind], locale);
}

/* Ana sayfanın üst çubuğu: logo, yasal sayfalar, dil seçici, "Listeye yazıl". path: dil değişince gidilecek sayfanın kökü. */
export function LegalHeader({ locale, active, path }: { locale: Locale; active: LegalPageKind | "refund"; path: string }) {
  const copy = legalCopy[locale];
  const [menu, setMenu] = useState(false);
  const scrolled = useScrolled();
  const changeLocale = (next: Locale) => {
    if (next !== locale) window.location.assign(localizedPath(path, next));
  };

  return (
    <div className={`topbar ${scrolled ? "scrolled" : ""} ${menu ? "open" : ""}`}>
    <header className="top wrap">
      <a className="logo" href={homePath(locale)} aria-label={copy.back}><Logo /></a>
      <nav id="legalnav" aria-label="Legal pages">
        {(Object.keys(routes) as LegalPageKind[]).map((item) => (
          <a className={item === active ? "on" : ""} aria-current={item === active ? "page" : undefined} href={routeFor(item, locale)} key={item}>{copy.nav[item]}</a>
        ))}
      </nav>
      <LangSelect locale={locale} label={copy.language} onChange={changeLocale} />
      <a className="btn" href={`${homePath(locale)}#download`}>{homeLocales[locale].ui.nav.cta}</a>
      <button className="menu" type="button" aria-label={translations[locale].nav.menu} aria-expanded={menu} aria-controls="legalnav" onClick={() => setMenu(!menu)}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">{menu ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}</svg>
      </button>
    </header>
    </div>
  );
}

export function LegalFooter({ locale }: { locale: Locale }) {
  const links = translations[locale].legal;
  return (
    <footer>
      <div className="wrap">
        <div className="lft"><a className="logo" href={homePath(locale)} aria-label="Albor"><Logo /></a><p className="tag">{homeLocales[locale].ui.footer.tagline}</p></div>
        <div className="fb">
          <span>© {new Date().getFullYear()} Albor · {legalCopy[locale].operator}, {legalCopy[locale].country}</span>
          <span className="legal"><a href={routeFor("privacy", locale)}>{links.privacy}</a><a href={routeFor("terms", locale)}>{links.terms}</a><a href={localizedPath("/refund", locale)}>{links.refund}</a><a href={routeFor("support", locale)}>{links.support}</a></span>
        </div>
      </div>
    </footer>
  );
}

export type LegalIntro = { eyebrow: string; title: string; intro: string; updatedLabel: string; updated: string };

/* Başlık bölümü, solda iletişim kutusu, sağda metin, altta iletişim kutusu */
export function LegalBody({ locale, doc, children }: { locale: Locale; doc: LegalIntro; children: ReactNode }) {
  const copy = legalCopy[locale];
  return (
    <>
      <section className="lhero">
        <div className="wrap">
          <a className="back" href={homePath(locale)}>← {copy.back}</a>
          <p className="kicker">{doc.eyebrow}</p>
          <h1>{doc.title}</h1>
          <p className="lead">{doc.intro}</p>
          <p className="facts"><span>{doc.updatedLabel}</span> <b>{doc.updated}</b></p>
        </div>
      </section>

      <section className="lbody">
        <div className="wrap lgrid">
          <aside>
            <p className="lbl">{copy.operatorLabel}</p>
            <strong>{copy.operator}</strong>
            <p>{copy.country}</p>
            <p className="lbl">{copy.contactLabel}</p>
            <a href="mailto:info@alborapp.com">info@alborapp.com</a>
          </aside>
          <article>{children}</article>
        </div>
      </section>

      <section className="lcontact">
        <div className="wrap">
          <div className="cbox">
            <div><p className="lbl">{copy.contactLabel}</p><h2>{copy.contactPrompt}</h2></div>
            <div><a className="btn" href="mailto:info@alborapp.com">info@alborapp.com <span aria-hidden="true">↗</span></a></div>
          </div>
        </div>
      </section>
    </>
  );
}

/* "1. Başlık" → numara ayrı stillenir */
function SectionTitle({ title }: { title: string }) {
  const match = title.match(/^(\d+)\.\s+(.*)$/);
  if (!match) return <h2>{title}</h2>;
  return <h2><i>{match[1].padStart(2, "0")}</i>{match[2]}</h2>;
}

export function LegalPage({ kind, initialLocale = "en" }: { kind: LegalPageKind; initialLocale?: Locale }) {
  const locale = initialLocale;
  const document = legalCopy[locale].documents[kind];

  useEffect(() => {
    documentElementLanguage(locale);
  }, [locale]);

  return (
    <main className="home lp">
      <LegalHeader locale={locale} active={kind} path={routes[kind]} />
      <LegalBody locale={locale} doc={document}>
        {document.sections.map((section) => (
          <section className="ls" key={section.title}>
            <SectionTitle title={section.title} />
            {section.paragraphs?.map((paragraph) => <p key={paragraph}>{linkEmail(paragraph)}</p>)}
            {section.bullets && <ul>{section.bullets.map((bullet) => <li key={bullet}>{linkEmail(bullet)}</li>)}</ul>}
          </section>
        ))}
        {kind === "support" && <SupportForm />}
      </LegalBody>
      <LegalFooter locale={locale} />
    </main>
  );
}

export function RefundPage({ locale }: { locale: Locale }) {
  const copy = refundCopy[locale];

  useEffect(() => {
    documentElementLanguage(locale);
  }, [locale]);

  return (
    <main className="home lp">
      <LegalHeader locale={locale} active="refund" path="/refund" />
      <LegalBody locale={locale} doc={copy.doc}>
        {copy.sections.map((section) => (
          <section className="ls" key={section.title}>
            <h2>{section.title}</h2>
            {section.paragraphs.map((paragraph) => <p key={paragraph}>{linkEmail(paragraph)}</p>)}
            {section.links && <ul>{section.links.map((link) => <li key={link.href}><a href={link.href}>{link.label}</a></li>)}</ul>}
          </section>
        ))}
      </LegalBody>
      <LegalFooter locale={locale} />
    </main>
  );
}

function SupportForm() {
  const [submitted, setSubmitted] = useState(false);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = String(data.get("subject") || "Albor destek talebi");
    const body = [
      `Ad: ${data.get("name") || ""}`,
      `E-posta: ${data.get("email") || ""}`,
      `Uygulama sürümü: ${data.get("version") || ""}`,
      `Cihaz / işletim sistemi: ${data.get("device") || ""}`,
      "",
      String(data.get("message") || ""),
    ].join("\n");
    window.location.href = `mailto:info@alborapp.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSubmitted(true);
  };

  return (
    <section className="sform" aria-labelledby="support-form-title">
      <h2 id="support-form-title">Destek talebi gönderin</h2>
      <p>Gizlilik Politikası’na uygun olarak yalnızca gerekli bilgileri paylaşın; hassas kişisel bilgi, ödeme bilgisi veya parola göndermeyin.</p>
      <form onSubmit={submit}>
        <label>Ad<input name="name" autoComplete="name" required /></label>
        <label>E-posta<input name="email" type="email" autoComplete="email" required /></label>
        <label>Konu<input name="subject" required /></label>
        <label className="wide">Mesaj<textarea name="message" rows={5} required /></label>
        <label>Uygulama sürümü<input name="version" placeholder="Örn. 1.0.0" /></label>
        <label>Cihaz / işletim sistemi<input name="device" placeholder="Örn. iPhone / iOS 18" /></label>
        <label className="wide">Ekran görüntüsü <input name="screenshot" type="file" accept="image/*" /></label>
        <p className="wide">Bu form e-posta uygulamanızı açar. Ekran görüntüsü eklemek isterseniz, açılan e-postaya dosyayı ekleyin.</p>
        <button className="btn wide" type="submit">E-posta ile devam et <span>↗</span></button>
        {submitted && <p className="wide" role="status">E-posta uygulamanız açılmadıysa doğrudan info@alborapp.com adresine yazabilirsiniz.</p>}
      </form>
    </section>
  );
}

function documentElementLanguage(locale: Locale) {
  document.documentElement.lang = locale;
}

function linkEmail(text: string) {
  const parts = text.split("info@alborapp.com");
  if (parts.length === 1) return text;
  return parts.map((part, index) => (
    <span key={`${part}-${index}`}>
      {index > 0 && <a className="inline-email" href="mailto:info@alborapp.com">info@alborapp.com</a>}
      {part}
    </span>
  ));
}
