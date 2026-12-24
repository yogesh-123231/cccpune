// Usage: node scripts/extract.mjs <path to capture folder>
import fs from "node:fs";
import path from "node:path";
import { load } from "cheerio";

const CAP = process.argv[2] ?? "../cccpune-capture/capture";
const UP = path.join(CAP, "assets/cccpune.com/wp-content/uploads");
const missing = new Set(), copied = new Set();

function image(src) {
  const m = src?.match(/wp-content\/uploads\/([^?"'\s]+)/);
  if (!m) return null;
  const rel = decodeURIComponent(m[1]);
  const base = rel.replace(/-\d+x\d+(?=\.\w+$)/, "");
  let hit = [base, rel].find((r) => fs.existsSync(path.join(UP, r)));
  if (!hit) {
    // fall back to the largest saved size of the same file
    const dir = path.dirname(base), ext = path.extname(base), name = path.basename(base, ext);
    const abs = path.join(UP, dir);
    const sizes = !fs.existsSync(abs) ? [] : fs.readdirSync(abs)
      .filter((f) => f.startsWith(name + "-") && f.endsWith(ext) && /^\d+x\d+$/.test(f.slice(name.length + 1, -ext.length)))
      .sort((a, b) => parseInt(b.slice(name.length + 1)) - parseInt(a.slice(name.length + 1)));
    if (sizes[0]) hit = `${dir}/${sizes[0]}`;
  }
  if (!hit) { missing.add(base); return { src: null, missing: base }; }
  const out = path.join("public/images", hit);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.copyFileSync(path.join(UP, hit), out);
  copied.add(hit);
  return { src: `/images/${hit}` };
}

const local = (u = "") => u.replace(/^https?:\/\/(www\.)?cccpune\.com/, "");
const slugOf = (u) => local(u).split(/[?#]/)[0].split("/").filter(Boolean).pop();
const text = (el) => el.text().replace(/\s+/g, " ").trim();

function html($, el) {
  if (!el.length) return "";
  const c = el.clone();
  c.find("script,style,noscript,form,iframe").remove();
  c.find("*").each((_, n) => {
    for (const a of Object.keys(n.attribs ?? {}))
      if (!["href", "src", "alt", "colspan", "rowspan"].includes(a)) $(n).removeAttr(a);
  });
  c.find("a[href]").each((_, n) => $(n).attr("href", local($(n).attr("href"))));
  c.find("img").each((_, n) => {
    const i = image($(n).attr("src"));
    i?.src ? $(n).attr("src", i.src) : $(n).remove();
  });
  return c.html().replace(/<!--[\s\S]*?-->/g, "").replace(/\s*\n\s*/g, "\n").trim();
}

const products = new Map(), projects = [], posts = [];
const groups = { categories: new Map(), tags: new Map(), brands: new Map() };
const kinds = { "tax-product_cat": ["categories", "product-category"], "tax-product_tag": ["tags", "product-tag"], "tax-pwb-brand": ["brands", "brand"] };

for (const file of fs.readdirSync(path.join(CAP, "html-raw")).sort()) {
  const $ = load(fs.readFileSync(path.join(CAP, "html-raw", file), "utf8"));
  const cls = ($("body").attr("class") ?? "").split(/\s+/);
  const url = local($('link[rel="canonical"]').attr("href") ?? "");
  const theme = cls.includes("theme-asri") ? "asri" : "structure";

  if (cls.includes("single-product")) {
    const slug = file.replace(/^product-|\.html$/g, "");
    const main = $("div.product.type-product").first();
    const summary = main.find(".summary").first();
    const links = (s) => summary.find(s).map((_, a) => slugOf($(a).attr("href"))).get();
    products.set(slug, {
      slug, theme,
      title: text(summary.find(".product_title").first()) || $("title").text().replace(/\s+[–-]\s+Construction Chemicals Corporation\s*$/, "").trim(),
      price: text(summary.find(".price").first()) || null,
      image: image(main.find(".woocommerce-product-gallery__image img").first().attr("data-large_image")
        ?? main.find(".woocommerce-product-gallery__image img").first().attr("src")),
      excerpt: html($, summary.find(".woocommerce-product-details__short-description")),
      description: html($, main.find("[class*='Tabs-panel--des']").first()),
      categories: links(".posted_in a"),
      tags: links(".tagged_as a"),
      brands: main.find(".pwb-single-product-brands a, [class*='Tabs-panel--pwb'] a")
        .map((_, a) => slugOf($(a).attr("href"))).get().filter((v, i, x) => x.indexOf(v) === i),
      related: main.find(".related li.product a.woocommerce-LoopProduct-link, .related li.product a[href*='/product/']")
        .map((_, a) => slugOf($(a).attr("href"))).get().filter((v, i, x) => x.indexOf(v) === i),
    });
  } else if (cls.includes("single-portfolio")) {
    const a = $("article.portfolio").first();
    const fields = [];
    a.find("h1,h2,h3,h4,h5,h6,p").each((_, n) => { const t = text($(n)); if (t) fields.push(t); });
    a.find("style,script").remove();
    projects.push({
      slug: file.replace(/^portfolio-|\.html$/g, ""),
      title: text(a.find("h3").first()),
      strings: a.find("*").contents().filter((_, n) => n.type === "text")
        .map((_, n) => n.data.replace(/\s+/g, " ").trim()).get().filter(Boolean),
      images: a.find("img").map((_, i) => image($(i).attr("src"))).get(),
    });
  } else if (cls.includes("single-post")) {
    posts.push({
      slug: file.replace(/\.html$/, ""), theme,
      title: text($("h1.entry-title, h1").last()),
      date: $('meta[property="article:published_time"]').attr("content") ?? (text($("time, .entry-date").first()) || null),
      image: image($('meta[property="og:image"]').attr("content") ?? $(".post-thumbnail img, .entry-thumbnail img").first().attr("src")),
      content: html($, $(".entry-content").first()),
    });
  } else {
    const kind = Object.keys(kinds).find((k) => cls.includes(k));
    if (!kind) continue;
    const [group, base] = kinds[kind];
    const full = url.replace(/page\/\d+\/$/, "");
    const key = full.startsWith(`/${base}/`) ? full.slice(base.length + 2, -1)
      : file.slice(base.length + 1, -5).replace(/-page-\d+$/, "");
    const g = groups[group].get(key) ?? { slug: key, name: "", products: [] };
    g.name ||= text($("h1").first()) || $("title").text().replace(/\s+(Archives\s+)?([–-]\s+(Page \d+[^–-]*[–-]\s+)?)Construction Chemicals Corporation\s*$/, "").replace(/\s+Archives$/, "").trim();
    $("li.product").each((_, li) => {
      const href = $(li).find("a[href*='/product/']").first().attr("href");
      if (href && !g.products.includes(slugOf(href))) g.products.push(slugOf(href));
    });
    groups[group].set(key, g);
  }
}

// Fill product memberships from the listing pages as well
for (const [group, map] of Object.entries(groups))
  for (const g of map.values())
    for (const s of g.products) {
      const p = products.get(s);
      const leaf = g.slug.split("/").pop();
      if (p && !p[group].includes(leaf)) p[group].push(leaf);
    }

const save = (file, data) => {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, JSON.stringify(data, null, 1));
};
const list = [...products.values()];
save("src/features/products/data/products.json", list);
save("src/features/products/data/categories.json", [...groups.categories.values()]);
save("src/features/products/data/tags.json", [...groups.tags.values()]);
save("src/features/products/data/brands.json", [...groups.brands.values()]);
save("src/features/projects/data/projects.json", projects);
save("src/features/blog/data/posts.json", posts);

const empty = (a, f) => a.filter((x) => !x[f] || x[f].length === 0 || x[f].src === null).map((x) => x.slug);
const report = [
  "# Extraction report", "",
  `Products ${list.length}, categories ${groups.categories.size}, tags ${groups.tags.size}, brands ${groups.brands.size}, projects ${projects.length}, posts ${posts.length}`,
  `Images copied ${copied.size}, missing ${missing.size}`, "",
  "## Empty fields",
  ...["title", "image", "excerpt", "description", "categories", "brands", "price"].map((f) => `- products without ${f}: ${empty(list, f).length}`),
  `- groups with no products: ${Object.values(groups).flatMap((m) => [...m.values()]).filter((g) => !g.products.length).map((g) => g.slug).join(", ") || "none"}`,
  `- posts without content: ${empty(posts, "content").length}`, "",
  "## Products without an image", ...empty(list, "image").map((s) => `- ${s}`), "",
  "## Missing image files", ...[...missing].sort().map((s) => `- ${s}`),
];
fs.writeFileSync("scripts/report.md", report.join("\n") + "\n");
console.log(report.slice(0, 14).join("\n"));

// Product list: keep list order, including products whose own page was not captured
const listing = new Map();
for (const f of ["products", "products-page-2", "products-page-3", "products-page-4"]) {
  const $ = load(fs.readFileSync(path.join(CAP, "html-raw", `${f}.html`), "utf8"));
  $("li.product").each((_, li) => {
    const slug = slugOf($(li).find('a[href*="/product/"]').first().attr("href") ?? "");
    if (!slug || listing.has(slug)) return;
    const own = products.get(slug);
    listing.set(slug, own ?? { slug, title: text($(li).find("h2,h3,.woocommerce-loop-product__title").first()),
      image: image($(li).find("img").first().attr("src")), categories: [], noPage: true });
  });
}
save("src/features/products/data/listing.json",
  [...listing.values()].map(({ slug, title, image, categories, noPage }) => ({ slug, title, image, categories, noPage })));

// Cards for products that appear in category/tag/brand lists but have no captured page
const cards = {};
for (const f of fs.readdirSync(path.join(CAP, "html-raw")).filter((f) => /^(product-category|product-tag|brand)-/.test(f))) {
  const $ = load(fs.readFileSync(path.join(CAP, "html-raw", f), "utf8"));
  $("li.product").each((_, li) => {
    const slug = slugOf($(li).find('a[href*="/product/"]').first().attr("href") ?? "");
    if (!slug || products.has(slug) || cards[slug]) return;
    cards[slug] = { slug, title: text($(li).find("h2,h3,.woocommerce-loop-product__title").first()),
      image: image($(li).find("img").first().attr("src")), categories: [], noPage: true };
  });
}
save("src/features/products/data/cards.json", cards);
