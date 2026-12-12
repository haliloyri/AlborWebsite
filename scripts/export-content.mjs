import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { LOCALES, openDb, loadCandidates } from "./db.mjs";
import { buildStory, validateSelection, assertNoLocked } from "./export-lib.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outDir = path.join(root, "public/content");

const appFlag = process.argv.indexOf("--app");
if (appFlag === -1 || !process.argv[appFlag + 1]) throw new Error("Usage: node scripts/export-content.mjs --app <path to app repo>");
const appPath = path.resolve(root, process.argv[appFlag + 1]);

const markup = await import(pathToFileURL(path.join(appPath, "src/utils/storyMarkup.js")).href);
const candidates = loadCandidates(openDb(appPath), markup);
const selection = JSON.parse(fs.readFileSync(path.join(root, "scripts/selection.json"), "utf8"));
const showcase = JSON.parse(fs.readFileSync(path.join(root, "app/home/showcase.json"), "utf8"));
const imageById = new Map(Object.entries(showcase).map(([image, id]) => [id, image]));

const errors = validateSelection(selection, candidates, [...imageById.keys()]);
if (errors.length) {
  for (const e of errors) console.error(e);
  process.exit(1);
}

const byId = new Map(candidates.map((c) => [c.id, c]));
const ids = [...selection].sort((a, b) => a - b);

/* Önce her şey bellekte kurulur; hata olursa diske hiçbir şey yazılmaz. */
const built = {}; // lang → id → StoryData
for (const lang of LOCALES) built[lang] = {};
for (const id of ids) {
  const c = byId.get(id);
  const parts = {};
  for (const lang of LOCALES) {
    const row = c.rows[lang];
    parts[lang] = buildStory({ id, title: row.title, description: row.description, content: row.content }, markup);
    if (!parts[lang]) {
      console.error(`hikâye ${id} ${lang} dilinde kurulamadı`);
      process.exit(1);
    }
  }
  const urls = Object.fromEntries(LOCALES.map((l) => [l, `/${l}/stories/${id}-${parts[l].slug}`]));
  for (const lang of LOCALES) {
    const story = {
      ...parts[lang],
      book: c.books[lang],
      author: c.author,
      year: c.year,
      topic: c.topic,
      topicName: c.topicNames[lang],
      urls,
    };
    if (imageById.has(id)) story.image = imageById.get(id);
    assertNoLocked(JSON.stringify(story), c.rows[lang].content, markup);
    built[lang][id] = story;
  }
}

/* Anahtarlar sıralı, girintisiz; diziler anlamlı sırasında kalır. */
const sortKeys = (v) =>
  Array.isArray(v) ? v.map(sortKeys)
  : v && typeof v === "object" ? Object.fromEntries(Object.keys(v).sort().map((k) => [k, sortKeys(v[k])]))
  : v;
const write = (file, data) => {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, JSON.stringify(sortKeys(data)) + "\n");
};

fs.rmSync(outDir, { recursive: true, force: true });
const counts = {};
for (const lang of LOCALES) {
  const topics = new Map(); // categoryId → { key, name, stories }
  const slugs = {};
  for (const id of ids) {
    const c = byId.get(id);
    const story = built[lang][id];
    write(path.join(outDir, lang, "stories", `${id}.json`), story);
    slugs[id] = story.slug;
    if (!topics.has(c.categoryId)) topics.set(c.categoryId, { key: c.topic, name: c.topicNames[lang], stories: [] });
    const { id: sid, slug, title, summary, message, lessonTitle, book, author, image } = story;
    topics.get(c.categoryId).stories.push({ id: sid, slug, title, summary, message, lessonTitle, book, author, ...(image ? { image } : {}) });
  }
  const ordered = [...topics.entries()].sort((a, b) => a[0] - b[0]).map(([, t]) => t);
  write(path.join(outDir, lang, "index.json"), { topics: ordered, slugs });
  counts[lang] = Object.fromEntries(ordered.map((t) => [t.key, t.stories.length]));
}

for (const lang of LOCALES) {
  console.log(`${lang}: ${ids.length} hikâye`);
  console.log("  " + Object.entries(counts[lang]).map(([k, n]) => `${k} ${n}`).join(", "));
}
