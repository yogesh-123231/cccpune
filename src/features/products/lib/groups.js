import products from "../data/products.json";
import cards from "../data/cards.json";
import { withExternal } from "./external";
import categories from "../data/categories.json";
import tags from "../data/tags.json";
import brands from "../data/brands.json";
import { site, brandLinks } from "@/shared/config/site";

const PER_PAGE = 9;
const bySlug = new Map([...Object.values(cards), ...products].map((p) => [p.slug, withExternal(p)]));
const names = new Map(categories.map((c) => [c.slug.split("/").pop(), c.name]));
const titleCase = (s) => s.replaceAll("-", " ").replace(/\b\w/g, (c) => c.toUpperCase());

// Include every group that is linked somewhere, even if its page was not captured
const linked = {
  "product-category": site.menu.find((m) => m.label === "Products").children.map((c) => c.href.split("/")[2]),
  "product-tag": ["roofs", "toilets", "basement", "retaining-wall", "walls", "podium", "tanks", "lift-pit", "dry-balcony"].map((s) => `waterproofing-${s}`),
  brand: brandLinks.map((b) => b.slug),
};
const source = { "product-category": categories, "product-tag": tags, brand: brands };

function allGroups(type) {
  const list = [...source[type]];
  for (const slug of linked[type])
    if (!list.some((g) => g.slug === slug)) list.push({ slug, name: titleCase(slug), products: [] });
  return list;
}

const items = (group) => group.products.map((s) => bySlug.get(s)).filter(Boolean);
const pageCount = (group) => Math.max(1, Math.ceil(items(group).length / PER_PAGE));

export function groupParams(type) {
  return allGroups(type).flatMap((g) => {
    const parts = g.slug.split("/");
    return [{ slug: parts }, ...Array.from({ length: pageCount(g) - 1 }, (_, i) => ({ slug: [...parts, "page", String(i + 2)] }))];
  });
}

export function getGroupPage(type, segments) {
  const at = segments.indexOf("page");
  const page = at < 0 ? 1 : Number(segments[at + 1]);
  const slug = (at < 0 ? segments : segments.slice(0, at)).join("/");
  const group = allGroups(type).find((g) => g.slug === slug);
  const all = items(group);
  const start = (page - 1) * PER_PAGE;
  return {
    title: group.name || titleCase(slug.split("/").pop()),
    base: `/${type}/${slug}/`,
    page, pages: pageCount(group), total: all.length, first: start + 1,
    products: all.slice(start, start + PER_PAGE).map((p) => ({ ...p, categoryNames: p.categories.map((s) => names.get(s)).filter(Boolean) })),
  };
}
