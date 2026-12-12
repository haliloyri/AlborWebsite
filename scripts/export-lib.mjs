const MAP = { ı: "i", ğ: "g", ü: "u", ş: "s", ö: "o", ç: "c", ä: "a", ß: "ss", ñ: "n" };
const TOPICS = ["finance", "psychology", "leadership", "health", "growth", "science", "philosophy", "communication", "productivity", "history"];

export function slugify(text) {
  const s = String(text)
    .toLowerCase()
    .replace(/i̇/g, "i")
    .replace(/[ığüşöçäßñ]/g, (ch) => MAP[ch])
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return s.slice(0, 80).replace(/-+$/, "");
}

const decodeText = (v) => (typeof v === "string" ? v : new TextDecoder("utf-8").decode(v));

function toRuns(text, markup) {
  return markup.parseInline(text).map((r) => {
    const run = { text: r.text };
    if (r.bold) run.bold = true;
    if (r.italic) run.italic = true;
    return run;
  });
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
