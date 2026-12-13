import type { Metadata } from "next";
import { Fraunces, Inter, Playfair_Display } from "next/font/google";
import { headers } from "next/headers";
import "./globals.css";
import { homeLocales, plainTitle } from "./home/data";

/* Uygulamayla aynı çift: başlıkta Playfair Display, metinde Inter */
const display = Playfair_Display({
  variable: "--font-display",
  subsets: ["latin", "latin-ext"],
  weight: ["500", "600", "700"],
});

const sans = Inter({
  variable: "--font-sans",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
});

/* Yalnız "Albor" adı için */
const brand = Fraunces({
  variable: "--font-brand",
  subsets: ["latin"],
  weight: ["700"],
  style: ["italic"],
});

export function generateMetadata(): Metadata {
  const title = `Albor — ${plainTitle(homeLocales.en.ui.hero.title)}`;
  const description = "Albor brings one idea a day from great books and true stories. Read or listen, then use it in conversation.";

  return {
    title,
    description,
    metadataBase: new URL("https://alborapp.com"),
    alternates: {
      languages: { tr: "/tr", en: "/en", de: "/de", es: "/es" },
    },
    icons: {
      icon: [
        { url: "/favicon.png?v=3", type: "image/png", sizes: "64x64" },
        { url: "/icon-192.png?v=3", type: "image/png", sizes: "192x192" },
        { url: "/albor-logo.png?v=3", type: "image/png", sizes: "512x512" },
      ],
      apple: [{ url: "/apple-touch-icon.png?v=3", type: "image/png", sizes: "180x180" }],
    },
    openGraph: { title, description, type: "website", locale: "en_US", images: [{ url: "/og.png", width: 1536, height: 1024, alt: "Albor — One idea a day. A clearer perspective." }] },
    twitter: { card: "summary_large_image", title, description, images: ["/og.png"] },
  };
}

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  // Set by worker/index.ts from the URL.
  const lang = (await headers()).get("x-albor-locale") ?? "en";
  return <html lang={lang}><body className={`${display.variable} ${sans.variable} ${brand.variable}`}>{children}</body></html>;
}
