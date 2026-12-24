// Usage: node scripts/extract-pages.mjs <path to capture folder>
import fs from "node:fs";
import path from "node:path";
import { load } from "cheerio";

const CAP = process.argv[2] ?? "../cccpune-capture/capture";
const page = (n) => load(fs.readFileSync(path.join(CAP, "html-raw", `${n}.html`), "utf8"));
const clean = (s) => s.replace(/\s+/g, " ").trim();
const save = (file, data) => { fs.mkdirSync(path.dirname(file), { recursive: true }); fs.writeFileSync(file, JSON.stringify(data, null, 1)); };
const one = ($, el, sel) => clean($(el).find(sel).first().text());

const lists = {};
for (const kind of ["completed-projects", "ongoing-projects"]) {
  const $ = page(kind);
  lists[kind] = [...new Set($('a[href*="/portfolio/"]').map((_, a) => $(a).attr("href").match(/\/portfolio\/([^/]+)/)?.[1]).get().filter(Boolean))];
}
save("src/features/projects/data/lists.json", lists);

let $ = page("faqs");
save("src/features/company/data/faqs.json", $(".pxl--item").toArray().map((e) => [one($, e, ".pxl-item--title"), one($, e, ".pxl-item--content")]).filter(([q, a]) => q && a));

$ = page("careers");
save("src/features/company/data/careers.json", $(".pxl-careers .pxl-item--inner, .pxl-careers1 .pxl-item--inner").toArray().map((e) => ({
  title: one($, e, ".pxl-item--title"),
  meta: $(e).find(".pxl-item--meta").children().map((_, c) => clean($(c).text())).get().filter(Boolean),
  text: one($, e, ".pxl-item--description"),
})).filter((j) => j.title));

$ = page("events");
save("src/features/company/data/events.json", $(".pxl-ticket .pxl--item").toArray().map((row) =>
  $(row).find("*").filter((_, e) => !$(e).children().length).map((_, e) => clean($(e).text())).get().filter(Boolean)));
