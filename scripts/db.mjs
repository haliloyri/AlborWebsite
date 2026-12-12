import { DatabaseSync } from "node:sqlite";
import path from "node:path";

export const LOCALES = ["tr", "en", "es", "de"];

export function openDb(appPath) {
  return new DatabaseSync(path.resolve(appPath, "assets/albor.db"), { readOnly: true });
}

export function decode(value) {
  if (value == null) return "";
  return typeof value === "string" ? value : new TextDecoder("utf-8").decode(value);
}

/* Yalnız seçilebilir hikâyeler: vaka değil, yazarı dolu, 4 dilde P1 biçiminde. */
export function loadCandidates(db, markup) {
  const stories = db
    .prepare(
      `SELECT s.id, s.book_no, s.viral_score, b.id AS book_id, b.author, b.publish_year,
              LOWER(c.category_name) AS topic, c.id AS category_id
       FROM stories s
       JOIN books b ON b.list_no = s.book_no
       JOIN subcategories sc ON sc.id = b.category_id
       JOIN categories c ON c.id = sc.categori_id
       WHERE COALESCE(s.is_case, 0) = 0 AND TRIM(COALESCE(b.author, '')) <> ''
       ORDER BY s.id`
    )
    .all();
  const storyRows = db.prepare("SELECT lang_code, title, description, content FROM story_translations WHERE story_id = ?");
  const bookRows = db.prepare("SELECT lang_code, title FROM book_translations WHERE book_id = ?");
  const topicRows = db.prepare("SELECT language, translation FROM categories_translations WHERE category_id = ?");

  const out = [];
  for (const s of stories) {
    const rows = {};
    for (const r of storyRows.all(s.id)) {
      if (LOCALES.includes(r.lang_code)) {
        rows[r.lang_code] = { title: decode(r.title), description: decode(r.description), content: decode(r.content) };
      }
    }
    if (!LOCALES.every((l) => rows[l] && markup.isP1Content(rows[l].content))) continue;
    const books = {};
    for (const r of bookRows.all(s.book_id)) books[r.lang_code] = decode(r.title);
    const topicNames = {};
    for (const r of topicRows.all(s.category_id)) topicNames[r.language] = decode(r.translation);
    if (!LOCALES.every((l) => books[l])) continue;
    out.push({
      id: s.id,
      listNo: s.book_no,
      topic: s.topic,
      categoryId: s.category_id,
      viralScore: s.viral_score ?? 0,
      author: decode(s.author),
      year: s.publish_year == null ? "" : String(s.publish_year),
      books,
      topicNames,
      rows,
    });
  }
  return out;
}
