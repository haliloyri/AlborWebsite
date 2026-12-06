"use client";

import { localeLabels, locales, type Locale } from "./translations";

/* Üst çubuktaki dil seçici. Görünen kısım kendi çizimimiz, üstünde şeffaf native select durur; klavye ve ekran okuyucu native select'i kullanır. */
export function LangSelect({ locale, label, onChange }: { locale: Locale; label: string; onChange: (next: Locale) => void }) {
  return (
    <label className="lang">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3Z" /></svg>
      <span className="full" aria-hidden="true">{localeLabels[locale]}</span>
      <span className="code" aria-hidden="true">{locale.toUpperCase()}</span>
      <svg className="chev" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="m3 4.5 3 3 3-3" /></svg>
      <select value={locale} onChange={(event) => onChange(event.target.value as Locale)} aria-label={label}>
        {locales.map((item) => <option value={item} key={item}>{localeLabels[item]}</option>)}
      </select>
    </label>
  );
}
