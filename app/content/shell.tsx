import type { CSSProperties, ReactNode } from "react";
import { categories, homeLocales } from "../home/data";
import { homePath, localizedPath } from "../locale-paths";
import { translations, type Locale } from "../translations";
import { contentUi } from "./ui";
import "./content.css";

/* Content category key → home page category key (app/home/data.ts). */
const homeKey: Record<string, string> = {
  psychology: "psikoloji", philosophy: "felsefe", finance: "finans", leadership: "liderlik", history: "tarih",
  science: "bilim", health: "saglik", communication: "iletisim", productivity: "verimlilik", growth: "gelisim",
};

export function topicColor(topic: string): string {
  return categories.find((category) => category.key === homeKey[topic])?.color ?? "#1d4947";
}

/* Shared frame of the story and topic pages: logo bar, content, footer. */
export function ContentShell({ locale, color, children }: { locale: Locale; color: string; children: ReactNode }) {
  const legal = translations[locale].legal;
  return (
    <div className="content" style={{ "--c": color } as CSSProperties}>
      <header className="ctop">
        <div className="cwrap">
          <a className="logo" href={homePath(locale)}><img src="/albor-brand-mark-v2.png" alt="" width="40" height="40" />Albor</a>
          <a className="btn" href={`${homePath(locale)}#download`}>{homeLocales[locale].ui.nav.cta}</a>
        </div>
      </header>
      <main className="cwrap">{children}</main>
      <footer className="cfoot">
        <div className="cwrap">
          <span>© {new Date().getFullYear()} Albor</span>
          <nav aria-label={contentUi[locale].legalNav}>
            <a href={localizedPath("/privacy", locale)}>{legal.privacy}</a>
            <a href={localizedPath("/terms", locale)}>{legal.terms}</a>
            <a href={localizedPath("/refund", locale)}>{legal.refund}</a>
            <a href={localizedPath("/support", locale)}>{legal.support}</a>
          </nav>
        </div>
      </footer>
    </div>
  );
}
