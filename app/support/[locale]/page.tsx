import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { legalMetadata } from "../../legal-copy";
import { LegalPage } from "../../legal-page";
import { isLocale } from "../../locale-paths";
import { locales } from "../../translations";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return isLocale(locale) ? legalMetadata("support", locale, "/support") : {};
}

export default async function LocalizedSupportPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return <LegalPage kind="support" initialLocale={locale} />;
}
