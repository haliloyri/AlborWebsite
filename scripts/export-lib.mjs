const MAP = { ı: "i", ğ: "g", ü: "u", ş: "s", ö: "o", ç: "c", ä: "a", ß: "ss", ñ: "n" };
const TOPICS = ["finance", "psychology", "leadership", "health", "growth", "science", "philosophy", "communication", "productivity", "history"];

export function slugify(text) {
  const s = String(text)
    .toLowerCase()
    .replace(/['’‘ʼ]/g, "")
    .replace(/i̇/g, "i")
    .replace(/[ığüşöçäßñ]/g, (ch) => MAP[ch])
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return s.slice(0, 80).replace(/-+$/, "");
}

/* The DB's English category names carry an emoji prefix ("💪 Health"): drop leading pictographs and spaces. */
export function cleanTopicName(name) {
  return name.replace(/^[\p{Extended_Pictographic}\p{Regional_Indicator}\u{1F3FB}-\u{1F3FF}\u{E0020}-\u{E007F}\uFE0F\u200D\s]+/u, "");
}

const decodeText = (v) => (typeof v === "string" ? v : new TextDecoder("utf-8").decode(v));

/* The app parser treats ##…## as a block only at the start of a line; a pair inside a paragraph
   becomes highlighted runs here. An unpaired ## stays literal and is caught by assertNoMarkers. */
function toRuns(text, markup) {
  return String(text).split(/##(.+?)##/s).flatMap((part, i) =>
    markup.parseInline(part).map((r) => {
      const run = { text: r.text };
      if (r.bold) run.bold = true;
      if (r.italic) run.italic = true;
      if (i % 2 === 1) run.mark = true;
      return run;
    })
  );
}

export function buildStory(row, markup) {
  const content = decodeText(row.content);
  const { format, segments } = markup.parseStoryMarkup(content);
  if (format !== "p1") return null;

  const pocket = segments.find((s) => s.type === "pocket");
  const message = pocket ? markup.stripInline(pocket.content).trim() : "";
  const lessons = segments.filter((s) => s.type === "lesson");
  const lessonTitle = lessons[0] ? lessons[0].title : "";

  const blocks = [];
  for (const s of segments) {
    if (s.section !== "open" && s.section !== "story") continue;
    if (s.type === "text") blocks.push({ type: "p", runs: toRuns(s.content, markup) });
    else if (s.type === "highlight" || s.type === "quote" || s.type === "bullet") blocks.push({ type: s.type, runs: toRuns(s.content, markup) });
    else if (s.type === "contrast") blocks.push({ type: "contrast", before: s.before, after: s.after });
  }

  if (!message || !lessonTitle || blocks.length === 0) return null;
  return {
    id: row.id,
    slug: slugify(row.title),
    title: row.title,
    summary: row.description,
    message,
    lessonTitle,
    lessonBody: toRuns(lessons[0].body, markup),
    moreLessons: lessons.slice(1).map((l) => l.title),
    blocks,
  };
}

export function validateSelection(ids, candidates, showcaseIds) {
  const errors = [];
  if (ids.length !== 100) errors.push(`Seçimde 100 hikâye olmalı, ${ids.length} var.`);
  const dupes = ids.filter((id, i) => ids.indexOf(id) !== i);
  if (dupes.length) errors.push(`Yinelenen numaralar: ${[...new Set(dupes)].join(", ")}.`);
  const byId = new Map(candidates.map((c) => [c.id, c]));
  const unknown = ids.filter((id) => !byId.has(id));
  if (unknown.length) errors.push(`Aday olmayan numaralar: ${unknown.join(", ")}.`);
  const known = [...new Set(ids)].filter((id) => byId.has(id)).map((id) => byId.get(id));

  const books = new Map();
  for (const c of known) books.set(c.listNo, [...(books.get(c.listNo) ?? []), c.id]);
  for (const [listNo, list] of books) if (list.length > 1) errors.push(`${listNo} numaralı kitaptan birden çok hikâye: ${list.join(", ")}.`);

  for (const t of TOPICS) {
    const n = known.filter((c) => c.topic === t).length;
    if (n !== 10) errors.push(`${t} kategorisinde 10 hikâye olmalı, ${n} var.`);
  }
  const missing = showcaseIds.filter((id) => !ids.includes(id));
  if (missing.length) errors.push(`Vitrin hikâyeleri seçimde yok: ${missing.join(", ")}.`);
  return errors;
}

const esc = (s) => JSON.stringify(s).slice(1, -1);

export function assertNoLocked(json, content, markup) {
  const { segments } = markup.parseStoryMarkup(content);
  const locked = [];
  let lessonNo = 0;
  for (const s of segments) {
    if (s.type === "reflection") locked.push(s.content);
    else if (s.type === "usecase") locked.push(s.content, s.line);
    else if (s.type === "lesson" && ++lessonNo > 1) locked.push(s.body);
  }
  for (const raw of locked) {
    const text = markup.stripInline(raw).trim();
    if (text && (json.includes(esc(text)) || json.includes(esc(raw)))) {
      throw new Error(`Kilitli içerik çıktıya sızdı: ${text.slice(0, 40)}`);
    }
  }
}

const MARKER_RE = /##|\$\$|&&|%%|@@|~~|\[\[(?:open|story|lessons|reflect|use|pocket)\]\]/;

/* Hikâye işaretlerinden biri çıktıda kalmışsa fırlatır. */
export function assertNoMarkers(text, where) {
  const m = MARKER_RE.exec(text);
  if (m) throw new Error(`${where}: çıktıda işaret kaldı (${m[0]}): …${text.slice(Math.max(0, m.index - 30), m.index + 30)}…`);
}

const LOCALES = ["tr", "en", "es", "de"];

/* Anahtarlar sıralı, girintisiz; diziler anlamlı sırasında kalır. */
const sortKeys = (v) =>
  Array.isArray(v) ? v.map(sortKeys)
  : v && typeof v === "object" ? Object.fromEntries(Object.keys(v).sort().map((k) => [k, sortKeys(v[k])]))
  : v;
const toFile = (data) => JSON.stringify(sortKeys(data)) + "\n";

/* Doğrular, her şeyi bellekte kurar. Hata varsa fırlatır; dosya yazmak çağıranın işidir.
   Döner: { files: Map<"dil/yol.json", metin>, counts: { dil: { kategori: sayı } } } */
export function planFiles({ candidates, selection, showcase }, markup) {
  const imageById = new Map(Object.entries(showcase).map(([image, id]) => [id, image]));
  const errors = validateSelection(selection, candidates, [...imageById.keys()]);
  if (errors.length) throw new Error(errors.join("\n"));

  const byId = new Map(candidates.map((c) => [c.id, c]));
  const ids = [...selection].sort((a, b) => a - b);
  const built = Object.fromEntries(LOCALES.map((l) => [l, {}]));
  for (const id of ids) {
    const c = byId.get(id);
    const parts = {};
    for (const lang of LOCALES) {
      const row = c.rows[lang];
      parts[lang] = buildStory({ id, title: row.title, description: row.description, content: row.content }, markup);
      if (!parts[lang]) throw new Error(`hikâye ${id} ${lang} dilinde kurulamadı`);
    }
    const urls = Object.fromEntries(LOCALES.map((l) => [l, `/${l}/stories/${id}-${parts[l].slug}`]));
    for (const lang of LOCALES) {
      const story = { ...parts[lang], book: c.books[lang], author: c.author, year: c.year, topic: c.topic, topicName: cleanTopicName(c.topicNames[lang]), urls };
      if (imageById.has(id)) story.image = imageById.get(id);
      assertNoLocked(JSON.stringify(story), c.rows[lang].content, markup);
      built[lang][id] = story;
    }
  }

  const files = new Map();
  const counts = {};
  for (const lang of LOCALES) {
    const topics = new Map();
    const slugs = {};
    for (const id of ids) {
      const c = byId.get(id);
      const story = built[lang][id];
      files.set(`${lang}/stories/${id}.json`, toFile(story));
      slugs[id] = story.slug;
      if (!topics.has(c.categoryId)) topics.set(c.categoryId, { key: c.topic, name: cleanTopicName(c.topicNames[lang]), stories: [] });
      const { id: sid, slug, title, summary, message, lessonTitle, book, author, image } = story;
      topics.get(c.categoryId).stories.push({ id: sid, slug, title, summary, message, lessonTitle, book, author, ...(image ? { image } : {}) });
    }
    const ordered = [...topics.entries()].sort((a, b) => a[0] - b[0]).map(([, t]) => t);
    files.set(`${lang}/index.json`, toFile({ topics: ordered, slugs }));
    counts[lang] = Object.fromEntries(ordered.map((t) => [t.key, t.stories.length]));
  }
  for (const [rel, text] of files) assertNoMarkers(text, rel);
  return { files, counts };
}
