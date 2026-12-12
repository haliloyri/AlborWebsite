import { locales, type Locale } from "./translations";

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export function homePath(locale: Locale): string {
  return `/${locale}`;
}

export function localizedPath(path: string, locale: Locale): string {
  const normalizedPath = path === "/" ? "" : path.startsWith("/") ? path : `/${path}`;
  return `${normalizedPath}/${locale}`;
}

const legalPages = ["privacy", "terms", "refund", "support", "data-deletion"];

/** Language of a URL: first segment for /{locale}/…, last segment for legal pages (/privacy/tr), else English. */
export function localeFromPath(pathname: string): Locale {
  const segments = pathname.split("/").filter(Boolean);
  const first = segments[0] ?? "";
  const last = segments[segments.length - 1] ?? "";
  if (isLocale(first)) return first;
  if (legalPages.includes(first) && isLocale(last)) return last;
  return "en";
}
