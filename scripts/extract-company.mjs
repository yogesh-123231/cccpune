// Usage: node scripts/extract-company.mjs <path to capture folder>
import fs from "node:fs";
import path from "node:path";
import { load } from "cheerio";

const CAP = process.argv[2] ?? "../cccpune-capture/capture";
const page = (n) => load(fs.readFileSync(path.join(CAP, "html-raw", `${n}.html`), "utf8"));
const clean = (s) => s.replace(/\s+/g, " ").trim();
const image = (rel) => {
  const from = path.join(CAP, "assets/cccpune.com/wp-content/uploads", rel);
  if (!fs.existsSync(from)) return null;
  fs.copyFileSync(from, path.join("public/images/company", path.basename(rel)));
  return `/images/company/${path.basename(rel)}`;
};
const paras = ($, el) => {
  const found = $(el).find("p, li").map((_, p) => clean($(p).text())).get().filter(Boolean);
  return found.length ? found : [clean($(el).text())];
};
// Widgets outside the site header and footer, by type
const widgets = ($) => (type) => $(`[data-widget_type="${type}.default"]`).filter((_, e) => !$(e).closest("header, footer").length).toArray();
const accordion = ($, el) => $(el).find(".elementor-accordion-item, .pxl--item").toArray().map((i) => [
  clean($(i).find(".pxl-item--title").first().text()),
  clean($(i).find(".pxl-item--content").first().text()),
]).filter(([t, x]) => t && x);

let $ = page("about-us"), w = widgets($);
const text = w("text-editor").concat(w("pxl_text_editor"), w("text_editor"));
const byStart = (s) => text.find((e) => clean($(e).text()).startsWith(s));
const tabs = w("pxl_tabs")[0] ?? w("tabs")[0];
const tabText = $(tabs).find(".pxl-item--content, .elementor-tab-content, .pxl-tabs--content > div").toArray().map((e) => clean($(e).text())).filter(Boolean);
const about = {
  intro: paras($, byStart("Construction Chemicals Corporation is a premier")),
  more: paras($, byStart("Our range of products")),
  tabs: ["Our Vision", "Our Mission", "Company Value"].map((t, i) => [t, tabText[i] ?? ""]),
  values: (w("pxl_icon_box").concat(w("icon_box"))).map((e) => [clean($(e).find("h1,h2,h3,h4,h5,h6").first().text()), clean($(e).find("p, .pxl-item--description").last().text())]),
  faqs: w("pxl_accordion").concat(w("accordion")).flatMap((e) => accordion($, e)).filter(([t]) => t.endsWith("?")),
};

$ = page("director"); w = widgets($);
const eds = w("text-editor").concat(w("pxl_text_editor"), w("text_editor"));
const ed = (s) => paras($, eds.find((e) => clean($(e).text()).startsWith(s)));
const director = {
  photo: image("2023/06/Pradeep-Kulkarni-2.jpg"),
  email: "kulkpradeep@gmail.com",
  sections: [["Professional Experience", ed("Worked as")], ["Current Position", ed("CEO of")], ["Profile", ed("CEO/Partner")]],
};

const awards = [
  ["2023/05/20230427_160439-e1684060106929-1024x694.jpg", "2023/03/STP-Limited-1.png"],
  ["2023/05/20230427_160742-2-e1684060872255.jpg", "2023/03/STP-Limited-1.png"],
  ["2023/05/20230427_160940-e1684060677884-1024x720.jpg", "2023/03/MYK-ARMENT-LOGO.jpg"],
].map(([a, b]) => ({ photo: image(a), logo: image(b) }));

// Old-theme page: keep the body text from "About us" onwards
$ = page("company");
const blocks = [];
let on = false;
$(".entry-content, #content, main").first().find("h1,h2,h3,h4,h5,p,li").each((_, e) => {
  const t = clean($(e).text());
  if (/^about us$/i.test(t) && /^h/.test(e.tagName)) { on = true; blocks.length = 0; }
  if (/^(about us|contact us|product categories)$/i.test(t) && blocks.length > 3) on = false;
  if (on && t) blocks.push([e.tagName[0] === "h" ? "h" : e.tagName, t]);
});

fs.writeFileSync("src/features/company/data/company.json", JSON.stringify({ about, director, awards, company: blocks }, null, 1));
console.log(JSON.stringify({ about, director, awards, company: blocks }, (k, v) => typeof v === "string" ? v.slice(0, 30) : v));
