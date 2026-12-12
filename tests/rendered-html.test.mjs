import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { registerHooks } from "node:module";
import { join, normalize } from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";

// The waitlist route imports `cloudflare:workers`, which plain Node cannot load: stub it.
registerHooks({
  resolve: (specifier, context, next) =>
    specifier === "cloudflare:workers"
      ? { url: "data:text/javascript,export const env = {};", shortCircuit: true }
      : next(specifier, context),
});

const { default: worker } = await import("../dist/server/index.js");
const clientRoot = fileURLToPath(new URL("../dist/client/", import.meta.url));

// The built worker, with ASSETS served from dist/client on disk (404 when missing).
const env = {
  ASSETS: {
    async fetch(request) {
      const path = normalize(decodeURIComponent(new URL(request.url).pathname));
      try {
        return new Response(await readFile(join(clientRoot, path)), { status: 200 });
      } catch {
        return new Response("Not found", { status: 404 });
      }
    },
  },
};
const ctx = { waitUntil() {}, passThroughOnException() {} };

/** Renders one path through the worker; redirects are not followed. */
function get(path) {
  return worker.fetch(new Request(`https://alborapp.com${path}`, { headers: { accept: "text/html" } }), env, ctx);
}

/** Follows one 308 to its location path, then returns the HTML. */
async function follow(path) {
  let res = await get(path);
  if (res.status === 308) res = await get(new URL(res.headers.get("location"), "https://alborapp.com").pathname);
  return res.text();
}

test("ana sayfa ve yasal sayfalar çalışır", async () => {
  for (const path of ["/", "/tr", "/en", "/privacy/tr", "/terms/en", "/refund/de", "/support/es"]) {
    assert.equal((await get(path)).status, 200, path);
  }
  assert.match(await (await get("/tr")).text(), /Albor/);
});

const TR = "/tr/stories/1701-basit-bir-kontrol-listesi-kac-hayat-kurtarabilir";
const EN = "/en/stories/1701-how-many-lives-can-a-simple-checklist-save";

test("hikâye sayfası: açık içerik ve sıra", async () => {
  const res = await get(TR);
  assert.equal(res.status, 200);
  const html = await res.text();
  assert.match(html, /<h1[^>]*>Basit Bir Kontrol Listesi Kaç Hayat Kurtarabilir\?<\/h1>/);
  assert.ok(html.includes("The Checklist Manifesto"));
  assert.ok(html.includes("Atul Gawande"));
  assert.ok(html.includes("On dokuz maddelik bir liste"));
  const message = html.indexOf("unutulunca en pahalıya patlayan adımları yazın");
  const lesson = html.indexOf("Kritik adımları hafızaya bırakmayın, görünür kılın.");
  const narrative = html.indexOf("ilk kesiden önce ekibin herkesi");
  assert.ok(message > 0 && lesson > message && narrative > lesson, "mesaj → ders → anlatı");
  assert.ok(html.includes('href="/tr/topics/health"'));
  assert.ok(html.includes('href="/tr#download"'));
});

test("hikâye sayfası: kilitli içerik ve süre yok", async () => {
  const html = await (await get(TR)).text();
  assert.ok(!html.includes("Kendi işinizde hangi pahalı"));                              // düşünme sorusu
  assert.ok(!html.includes("Aynı teslim öncesi hata iki kez"));                          // sohbet kartı
  assert.ok(!html.includes("Dünya Sağlık Örgütü ekibi, ameliyathanelerde unutulan"));    // 1 dk özet
  assert.ok(!/\d+\s*(dk|dakika|min)\b/i.test(html));
});

test("hikâye sayfası: canonical, hreflang, başlık, JSON-LD", async () => {
  const html = await (await get(EN)).text();
  assert.ok(html.includes(`<link rel="canonical" href="https://alborapp.com${EN}"`));
  for (const lang of ["tr", "en", "es", "de", "x-default"]) assert.match(html, new RegExp(`hreflang="${lang}"`, "i"));
  assert.ok(html.includes(`href="https://alborapp.com${TR}"`));
  const xDefault = html.match(/<link[^>]+hreflang="x-default"[^>]*>/i)?.[0] ?? "";
  assert.ok(xDefault.includes(`https://alborapp.com${EN}`));
  assert.match(html, /<title>How Many Lives Can a Simple Checklist Save\? — The Checklist Manifesto \| Albor<\/title>/);
  assert.ok(html.includes('"@type":"Article"'));
  assert.ok(html.includes('"@type":"Book"'));
});

test("hikâye sayfası: dört dilde açılır", async () => {
  for (const lang of ["tr", "en", "es", "de"]) {
    const res = await get(`/${lang}/stories/1701`);
    assert.equal(res.status, 308, lang);
    assert.equal((await get(new URL(res.headers.get("location"), "https://alborapp.com").pathname)).status, 200, lang);
  }
});

test("hikâye adresi: slug'sız ve yanlış slug 308 ile yönlenir", async () => {
  for (const path of ["/tr/stories/1701", "/tr/stories/1701-eski-baslik"]) {
    const res = await get(path);
    assert.equal(res.status, 308, path);
    assert.equal(new URL(res.headers.get("location"), "https://alborapp.com").pathname, TR);
  }
});

test("hikâye adresi: geçersiz numara, listede olmayan hikâye ve dil 404", async () => {
  for (const path of ["/tr/stories/abc", "/tr/stories/999999", "/tr/stories/1794", "/fr/stories/1701"]) {
    assert.equal((await get(path)).status, 404, path);
  }
});

test("kategori sayfası: 10 hikâye kartı", async () => {
  const res = await get("/tr/topics/health");
  assert.equal(res.status, 200);
  const html = await res.text();
  assert.match(html, /<h1[^>]*>Sağlık<\/h1>/);
  assert.equal((html.match(/<article class="st/g) ?? []).length, 10);
  assert.ok(html.includes(`href="${TR}"`));
  assert.ok(html.includes('<link rel="canonical" href="https://alborapp.com/tr/topics/health"'));
  assert.ok(!/\d+\s*(dk|dakika|min)\b/i.test(html));
});

test("kategori sayfası: bilinmeyen anahtar 404, on kategori dört dilde 200", async () => {
  assert.equal((await get("/tr/topics/yok")).status, 404);
  for (const key of ["finance", "psychology", "leadership", "health", "growth", "science", "philosophy", "communication", "productivity", "history"]) {
    for (const lang of ["tr", "en", "es", "de"]) assert.equal((await get(`/${lang}/topics/${key}`)).status, 200, `${lang}/${key}`);
  }
});

test("site haritası: mevcut 9 + 400 hikâye + 40 kategori", async () => {
  const xml = await (await get("/sitemap.xml")).text();
  for (const path of [TR, EN, "/de/topics/health", "/privacy", "/tr"]) assert.ok(xml.includes(`<loc>https://alborapp.com${path}</loc>`), path);
  assert.equal((xml.match(/<loc>/g) ?? []).length, 449);
  assert.ok(!xml.includes("/stories/1794"));
});

test("ana sayfa: vitrin kartı ve kategori linkleri", async () => {
  const html = await (await get("/tr")).text();
  assert.ok(html.includes('href="/tr/stories/1701"'));
  assert.ok(html.includes('href="/tr/topics/health"'));
});

test("vitrin hikâyesi: sayfada kart görseli", async () => {
  assert.match(await follow("/tr/stories/1701"), /<img[^>]+src="[^"]*\/stories\/\d\d\.webp/);
});

test("hikâye sayfası: kitap satırı kategori sayfasına bağlanır", async () => {
  const html = await (await get(TR)).text();
  const src = html.match(/<p class="src">((?:(?!<\/p>)[\s\S])*)<\/p>/)?.[1] ?? "";
  assert.match(src, /<a[^>]+href="\/tr\/topics\/health"/);
});

test("kategori adı emojisiz", async () => {
  assert.match(await (await get("/en/topics/health")).text(), /<h1[^>]*>Health<\/h1>/);
});

test("erişilebilirlik: nav etiketli, kilitli satırlar ekran okuyucuya söylenir", async () => {
  for (const path of [TR, "/tr/topics/health"]) {
    const html = await (await get(path)).text();
    assert.ok(/<nav[^>]+aria-label="[^"]+"/.test(html), path);
    assert.ok(!/<nav(?![^>]*aria-label)[^>]*>/.test(html), `${path}: etiketsiz nav`);
  }
  const html = await (await get(TR)).text();
  const rows = html.match(/<li class="locked">(?:(?!<\/li>)[\s\S])*<\/li>/g) ?? [];
  assert.ok(rows.length >= 3);
  for (const row of rows) assert.ok(row.includes("Yalnızca uygulamada"), row);
});

test("hikâye sayfası: paragraf içi vurgu <mark>, işaret yok", async () => {
  const html = await follow("/en/stories/1123");
  assert.ok(html.includes("<mark"));
  assert.ok(!html.includes("##"));
});

/** Same worker, other ASSETS: content requests fail with 500, or no binding at all. */
function getWith(assets, path) {
  return worker.fetch(new Request(`https://alborapp.com${path}`, { headers: { accept: "text/html" } }), { ...env, ASSETS: assets }, ctx);
}
const failingAssets = {
  async fetch(request) {
    return new URL(request.url).pathname.startsWith("/content/") ? new Response("boom", { status: 500 }) : env.ASSETS.fetch(request);
  },
};

test("bir hikâye sayfası isteği aynı içerik dosyasını bir kez okur", async () => {
  const seen = [];
  const counting = {
    async fetch(request) {
      seen.push(new URL(request.url).pathname);
      return env.ASSETS.fetch(request);
    },
  };
  assert.equal((await getWith(counting, TR)).status, 200);
  assert.deepEqual(seen.filter((p) => p.startsWith("/content/")), ["/content/tr/stories/1701.json"]);
});

test("içerik okunamazsa 500, 404 değil; site haritası küçülmez", async () => {
  for (const [name, assets] of [["500", failingAssets], ["bağlantı yok", undefined]]) {
    assert.equal((await getWith(assets, TR)).status, 500, `${name}: hikâye`);
    assert.equal((await getWith(assets, "/tr/topics/health")).status, 500, `${name}: kategori`);
    const res = await getWith(assets, "/sitemap.xml");
    const locs = ((await res.text()).match(/<loc>/g) ?? []).length;
    assert.ok(res.status >= 500 && locs !== 9, `${name}: site haritası ${res.status}, ${locs} adres`);
  }
  assert.equal((await get("/tr/stories/999999")).status, 404);
});

test("html lang adresin diline uyar", async () => {
  const cases = [["/tr/stories/1701", "tr"], ["/tr", "tr"], ["/de/topics/health", "de"], ["/privacy/tr", "tr"], ["/refund/de", "de"], ["/", "en"]];
  for (const [path, lang] of cases) assert.ok((await follow(path)).includes(`<html lang="${lang}"`), path);
});

test("hikâye sayfası: og:url ve twitter kartı", async () => {
  const html = await (await get(EN)).text();
  const og = html.match(/<meta[^>]+property="og:url"[^>]*>/)?.[0] ?? "";
  assert.ok(og.includes(`content="https://alborapp.com${EN}"`), og);
  const tw = html.match(/<meta[^>]+name="twitter:title"[^>]*>/)?.[0] ?? "";
  assert.ok(tw.includes("How Many Lives Can a Simple Checklist Save?"), tw);
  assert.match(html, /<meta[^>]+name="twitter:card"[^>]+content="summary_large_image"/);
  const topic = await (await get("/de/topics/health")).text();
  assert.ok(/<meta[^>]+property="og:url"[^>]+content="https:\/\/alborapp\.com\/de\/topics\/health"/.test(topic));
});

test("site haritası: lastmod yalnızca mevcut 9 adreste", async () => {
  const xml = await (await get("/sitemap.xml")).text();
  assert.equal((xml.match(/<loc>/g) ?? []).length, 449);
  assert.equal((xml.match(/<lastmod>/g) ?? []).length, 9);
});
