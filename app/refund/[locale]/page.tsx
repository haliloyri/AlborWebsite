import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { RefundPage } from "../../legal-page";
import { isLocale } from "../../locale-paths";
import { locales } from "../../translations";
import { refundCopy } from "../copy";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return { ...refundCopy[locale].meta, alternates: { canonical: `https://alborapp.com/refund/${locale}` } };
}

export default async function LocalizedRefundPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return <RefundPage locale={locale} />;
}
