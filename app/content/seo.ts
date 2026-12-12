import { createElement } from "react";
import type { Metadata } from "next";
import type { Locale } from "../translations";

export const siteUrl = "https://alborapp.com";

/** Canonical plus hreflang links for all four languages; x-default is English. All absolute. */
export function alternatesFor(urls: Record<Locale, string>, self: Locale): Metadata["alternates"] {
  return {
    canonical: siteUrl + urls[self],
    languages: {
      tr: siteUrl + urls.tr,
      en: siteUrl + urls.en,
      es: siteUrl + urls.es,
      de: siteUrl + urls.de,
      "x-default": siteUrl + urls.en,
    },
  };
}

/** Structured data script; `<` is escaped so the JSON cannot close the tag. */
export function JsonLd({ data }: { data: object }) {
  return createElement("script", {
    type: "application/ld+json",
    dangerouslySetInnerHTML: { __html: JSON.stringify(data).replace(/</g, "\\u003c") },
  });
}
