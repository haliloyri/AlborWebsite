import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { openDb, loadCandidates } from "./db.mjs";

const CATEGORIES = ["finance", "psychology", "leadership", "health", "growth", "science", "philosophy", "communication", "productivity", "history"];
const PER_CATEGORY = 10;
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

const appFlag = process.argv.indexOf("--app");
if (appFlag === -1 || !process.argv[appFlag + 1]) throw new Error("Usage: node scripts/select-stories.mjs --app <path to app repo>");
const appPath = path.resolve(root, process.argv[appFlag + 1]);

const markup = await import(pathToFileURL(path.join(appPath, "src/utils/storyMarkup.js")).href);
const candidates = loadCandidates(openDb(appPath), markup);
const showcase = new Set(Object.values(JSON.parse(fs.readFileSync(path.join(root, "app/home/showcase.json"), "utf8"))));

const byScore = (a, b) => b.viralScore - a.viralScore || a.id - b.id;
const selection = [];

for (const topic of CATEGORIES) {
  const inTopic = candidates.filter((c) => c.topic === topic);
  const picked = inTopic.filter((c) => showcase.has(c.id)).map((c) => ({ c, why: "vitrin" }));
  const taken = new Set(picked.map((p) => p.c.listNo));

  /* Vitrinde hikâyesi olmayan her kitabın en yüksek puanlı hikâyesi aday olur. */
  const best = new Map();
  for (const c of [...inTopic].sort(byScore)) if (!taken.has(c.listNo) && !best.has(c.listNo)) best.set(c.listNo, c);
  for (const c of [...best.values()].sort(byScore)) {
    if (picked.length >= PER_CATEGORY) break;
    picked.push({ c, why: "puan" });
  }
  if (picked.length < PER_CATEGORY) throw new Error(`${topic}: only ${picked.length} selectable books, need ${PER_CATEGORY}`);
  if (picked.length > PER_CATEGORY) throw new Error(`${topic}: ${picked.length} showcase books, max ${PER_CATEGORY}`);

  console.log(`\n${topic}`);
  for (const { c, why } of picked.sort((a, b) => a.c.id - b.c.id)) {
    console.log(`  ${String(c.id).padEnd(5)} ${c.books.tr.slice(0, 30).padEnd(30)} ${c.author.slice(0, 26).padEnd(26)} ${c.rows.tr.title.slice(0, 44).padEnd(44)} ${String(c.viralScore).padStart(3)}  ${why}`);
    selection.push(c.id);
  }
}

selection.sort((a, b) => a - b);
fs.writeFileSync(path.join(root, "scripts/selection.json"), JSON.stringify(selection) + "\n");
console.log(`\n${selection.length} stories written to scripts/selection.json`);
