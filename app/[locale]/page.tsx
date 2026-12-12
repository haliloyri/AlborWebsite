import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Home from "../page";
import { isLocale } from "../locale-paths";
import { homeLocales, plainTitle } from "../home/data";
import { locales, type Locale } from "../translations";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

/* Sekme başlığı hero başlığıyla aynıdır. */
const descriptionByLocale: Record<Locale, string> = {
  tr: "Albor, güçlü kitaplardan ve gerçek hikâyelerden her gün tek bir fikir getirir. Oku ya da dinle, sohbetinde kullan.",
  en: "Albor brings one idea a day from great books and true stories. Read or listen, then use it in conversation.",
  de: "Albor bringt dir jeden Tag eine Idee aus starken Büchern und wahren Geschichten. Lesen oder hören, im Gespräch nutzen.",
  es: "Albor te trae cada día una idea de grandes libros e historias reales. Léela o escúchala y úsala en tus conversaciones.",
};

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const key = isLocale(locale) ? locale : "tr";
  return { title: `Albor — ${plainTitle(homeLocales[key].ui.hero.title)}`, description: descriptionByLocale[key], alternates: { canonical: `https://alborapp.com/${locale}` } };
}

export default async function LocalizedHomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return <Home initialLocale={locale} />;
}
