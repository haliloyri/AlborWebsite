import type { Locale } from "../translations";
import type { LocaleIndex, StoryData } from "./types";

declare global {
  // Set by worker/index.ts on every request: the static assets binding and the request origin.
  var __ALBOR_ASSETS: Fetcher | undefined;
  var __ALBOR_ORIGIN: string | undefined;
}

// Asset URLs use the current request's origin, as worker/index.ts does for images: in
// `npm run dev` that is the Vite server's own host, which its host check accepts.
// Only a 404 means "no such content"; any other failure throws, so the page answers 500.
async function fetchJson<T>(path: string): Promise<T | null> {
  const assets = globalThis.__ALBOR_ASSETS;
  const origin = globalThis.__ALBOR_ORIGIN;
  if (!assets || !origin) throw new Error("Content read failed: ASSETS binding unavailable");
  const res = await assets.fetch(new Request(new URL(`/content/${path}`, origin)));
  if (res.status === 404) return null;
  if (res.status !== 200) throw new Error(`Content read failed: /content/${path} answered ${res.status}`);
  return (await res.json()) as T;
}

// generateMetadata, the page and the layout all read the same file in one request, and
// React's cache() does not span them in vinext. Content only changes with a deploy, so
// memoize the promise; a small cap keeps the isolate's memory bounded.
const memo = new Map<string, Promise<unknown>>();
const MEMO_MAX = 64;
let memoAssets: Fetcher | undefined;
function readJson<T>(path: string): Promise<T | null> {
  // A different assets binding is a different deploy (or a test stub): start clean.
  if (memoAssets !== globalThis.__ALBOR_ASSETS) {
    memo.clear();
    memoAssets = globalThis.__ALBOR_ASSETS;
  }
  const hit = memo.get(path);
  if (hit) return hit as Promise<T | null>;
  const p = fetchJson<T>(path);
  memo.set(path, p);
  p.catch(() => memo.delete(path));
  if (memo.size > MEMO_MAX) memo.delete(memo.keys().next().value!);
  return p;
}

export function getIndex(locale: Locale): Promise<LocaleIndex | null> {
  return readJson<LocaleIndex>(`${locale}/index.json`);
}

export function getStory(locale: Locale, id: number): Promise<StoryData | null> {
  return readJson<StoryData>(`${locale}/stories/${id}.json`);
}
