import type { Locale } from "../translations";
import type { LocaleIndex, StoryData } from "./types";

declare global {
  // Set by worker/index.ts on every request: the static assets binding.
  var __ALBOR_ASSETS: Fetcher | undefined;
}

// The binding ignores the host. In `npm run dev` it forwards to the Vite server,
// whose host check rejects unknown hosts with 403, so the host is localhost.
async function readJson<T>(path: string): Promise<T | null> {
  const res = await globalThis.__ALBOR_ASSETS?.fetch(new Request(`https://localhost/content/${path}`));
  return res?.status === 200 ? ((await res.json()) as T) : null;
}

export function getIndex(locale: Locale): Promise<LocaleIndex | null> {
  return readJson<LocaleIndex>(`${locale}/index.json`);
}

export function getStory(locale: Locale, id: number): Promise<StoryData | null> {
  return readJson<StoryData>(`${locale}/stories/${id}.json`);
}
