import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { LOCALES, openDb, loadCandidates } from "./db.mjs";
import { planFiles } from "./export-lib.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outDir = path.join(root, "public/content");

const appFlag = process.argv.indexOf("--app");
if (appFlag === -1 || !process.argv[appFlag + 1]) throw new Error("Usage: node scripts/export-content.mjs --app <path to app repo>");
const appPath = path.resolve(root, process.argv[appFlag + 1]);

const markup = await import(pathToFileURL(path.join(appPath, "src/utils/storyMarkup.js")).href);
const candidates = loadCandidates(openDb(appPath), markup);
const selection = JSON.parse(fs.readFileSync(path.join(root, "scripts/selection.json"), "utf8"));
const showcase = JSON.parse(fs.readFileSync(path.join(root, "app/home/showcase.json"), "utf8"));

let plan;
try {
  plan = planFiles({ candidates, selection, showcase }, markup);
} catch (err) {
  console.error(err.message);
  process.exit(1);
}

fs.rmSync(outDir, { recursive: true, force: true });
for (const [rel, text] of plan.files) {
  const file = path.join(outDir, rel);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, text);
}

for (const lang of LOCALES) {
  console.log(`${lang}: ${selection.length} hikâye`);
  console.log("  " + Object.entries(plan.counts[lang]).map(([k, n]) => `${k} ${n}`).join(", "));
}
