import test from "node:test";
import assert from "node:assert/strict";
import { slugify, buildStory, validateSelection, assertNoLocked, planFiles, cleanTopicName } from "../scripts/export-lib.mjs";

const markup = await import("../../Spark/src/utils/storyMarkup.js");

test("slugify: Türkçe ve Almanca harfler", () => {
  assert.equal(slugify("Basit Bir Kontrol Listesi Kaç Hayat Kurtarabilir?"), "basit-bir-kontrol-listesi-kac-hayat-kurtarabilir");
  assert.equal(slugify("Größe & Straße — İIığ"), "grosse-strasse-iiig");
  assert.ok(slugify("a".repeat(200)).length <= 80);
});

const P1 = [
  "[[open]]", "Açılış cümlesi.", "",
  "[[story]]", "Birinci paragraf **kalın** sözle.", "", "##Vurgulu cümle.##", "", "~~Önce :: Sonra~~", "",
  "[[lessons]]", "$$**İlk ders.** İlk gövde.$$", "", "$$**İkinci ders.** GIZLI_GOVDE$$", "",
  "[[reflect]]", "&&GIZLI_SORU&&", "",
  "[[use]]", '%%context:meeting | Durum. :: "GIZLI_REPLIK"%%', "",
  "[[pocket]]", "@@Cep cümlesi.@@",
].join("\r\n");

test("buildStory: açık alanlar ve blok sırası", () => {
  const s = buildStory({ id: 5, title: "Başlık", description: "Özet.", content: P1 }, markup);
  assert.equal(s.slug, "baslik");
  assert.equal(s.summary, "Özet.");
  assert.equal(s.message, "Cep cümlesi.");
  assert.equal(s.lessonTitle, "İlk ders.");
  assert.deepEqual(s.lessonBody, [{ text: "İlk gövde." }]);
  assert.deepEqual(s.moreLessons, ["İkinci ders."]);
  assert.deepEqual(s.blocks.map((b) => b.type), ["p", "p", "highlight", "contrast"]);
  assert.deepEqual(s.blocks[1].runs, [{ text: "Birinci paragraf " }, { text: "kalın", bold: true }, { text: " sözle." }]);
  assert.deepEqual(s.blocks[3], { type: "contrast", before: "Önce", after: "Sonra" });
});

test("buildStory: kilitli içerik çıktıda yok", () => {
  const json = JSON.stringify(buildStory({ id: 5, title: "B", description: "Ö", content: P1 }, markup));
  for (const secret of ["GIZLI_GOVDE", "GIZLI_SORU", "GIZLI_REPLIK"]) assert.ok(!json.includes(secret));
  assert.doesNotThrow(() => assertNoLocked(json, P1, markup));
  assert.throws(() => assertNoLocked(json + "GIZLI_SORU", P1, markup));
});

test("buildStory: P1 olmayan ya da eksik hikâye null", () => {
  assert.equal(buildStory({ id: 1, title: "B", description: "Ö", content: "Düz metin ##vurgu##" }, markup), null);
  assert.equal(buildStory({ id: 1, title: "B", description: "Ö", content: P1.replace("@@Cep cümlesi.@@", "") }, markup), null);
});

test("buildStory: bayt içerik UTF-8 çözülür", () => {
  const s = buildStory({ id: 5, title: "B", description: "Ö", content: Buffer.from(P1, "utf8") }, markup);
  assert.equal(s.lessonTitle, "İlk ders.");
});

test("validateSelection: geçerli liste ve bozulan kurallar", () => {
  const topics = ["finance", "psychology", "leadership", "health", "growth", "science", "philosophy", "communication", "productivity", "history"];
  const candidates = topics.flatMap((topic, t) => Array.from({ length: 11 }, (_, i) => ({ id: t * 100 + i, listNo: t * 100 + i, topic })));
  candidates.push({ id: 5000, listNo: 0, topic: "finance" });            // 0 numaralı kitabın ikinci hikâyesi
  const good = topics.flatMap((_, t) => Array.from({ length: 10 }, (_, i) => t * 100 + i));
  assert.deepEqual(validateSelection(good, candidates, [0, 100]), []);
  assert.equal(validateSelection(good.slice(1), candidates, []).length > 0, true);                    // 99 eleman
  assert.equal(validateSelection([...good.slice(1), good[1]], candidates, []).length > 0, true);       // yineleme
  assert.equal(validateSelection([good[0], ...good.slice(2), 5000], candidates, []).length > 0, true); // aynı kitaptan iki
  assert.equal(validateSelection([...good.slice(1), 110], candidates, []).length > 0, true);           // kategori 9 / 11
  assert.equal(validateSelection([...good.slice(1), 777777], candidates, []).length > 0, true);        // aday değil
  assert.equal(validateSelection(good, candidates, [10]).length > 0, true);                            // vitrin dışarıda
});

const LANGS = ["tr", "en", "es", "de"];
const TOPIC_KEYS = ["finance", "psychology", "leadership", "health", "growth", "science", "philosophy", "communication", "productivity", "history"];
function fixture() {
  const candidates = TOPIC_KEYS.flatMap((topic, t) =>
    Array.from({ length: 10 }, (_, i) => {
      const id = t * 100 + i + 1;
      return {
        id, listNo: id, topic, categoryId: t + 1, author: "Yazar", year: "2000",
        books: Object.fromEntries(LANGS.map((l) => [l, `Kitap ${id} ${l}`])),
        topicNames: Object.fromEntries(LANGS.map((l) => [l, `${topic} ${l}`])),
        rows: Object.fromEntries(LANGS.map((l) => [l, { title: `Başlık ${id} ${l}`, description: "Özet.", content: P1 }])),
      };
    })
  );
  return { candidates, selection: candidates.map((c) => c.id), showcase: {} };
}

test("planFiles: geçerli girdi 404 dosya planlar, hiçbir şey yazmaz", () => {
  const { files } = planFiles(fixture(), markup);
  assert.equal(files.size, 404);
  assert.ok(files.has("tr/stories/1.json") && files.has("de/index.json"));
});

test("planFiles: bir dilde kurulamayan hikâye hata verir, id ve dili söyler", () => {
  const input = fixture();
  input.candidates[7].rows.es.content = "[[open]]\nSadece açılış.";
  assert.throws(() => planFiles(input, markup), /hikâye 8 es dilinde kurulamadı/);
});

test("planFiles: bozuk seçim kural cümlesiyle hata verir", () => {
  const input = fixture();
  input.selection = input.selection.slice(1);
  assert.throws(() => planFiles(input, markup), /100 hikâye olmalı, 99 var/);
});

test("cleanTopicName: baştaki emoji ve boşluk gider", () => {
  assert.equal(cleanTopicName("💪 Health"), "Health");
  assert.equal(cleanTopicName("🏴 Leadership"), "Leadership");
  assert.equal(cleanTopicName("⏳ History"), "History");
  assert.equal(cleanTopicName("Sağlık"), "Sağlık");
  assert.equal(cleanTopicName("İletişim"), "İletişim");
});

test("slugify: kesme işaretleri tire olmaz", () => {
  assert.equal(slugify("Ronald Read's Secret"), "ronald-reads-secret");
  assert.equal(slugify("Ronald Read’in Sırrı"), "ronald-readin-sirri");
  assert.equal(slugify("Read‘s ʼx"), "reads-x");
});

test("buildStory: paragraf ortasındaki ##vurgu## işaretli run olur", () => {
  const content = P1.replace("Birinci paragraf **kalın** sözle.", "Önce. ##Orta **kalın** cümle.## Sonra.");
  const s = buildStory({ id: 5, title: "B", description: "Ö", content }, markup);
  assert.deepEqual(s.blocks[1].runs, [
    { text: "Önce. " },
    { text: "Orta ", mark: true },
    { text: "kalın", bold: true, mark: true },
    { text: " cümle.", mark: true },
    { text: " Sonra." },
  ]);
  assert.ok(!JSON.stringify(s).includes("##"));
});

test("planFiles: çıktıda kalan işaret hata verir", () => {
  for (const planted of ["Başlık ## x", "Başlık $$ x", "Başlık && x", "Başlık %% x", "Başlık @@ x", "Başlık ~~ x", "Başlık [[story]] x"]) {
    const input = fixture();
    input.candidates[3].rows.en.title = planted;
    assert.throws(() => planFiles(input, markup), /işaret/, planted);
  }
});
