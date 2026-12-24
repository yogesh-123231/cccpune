import rawProducts from "./data/products.json";
import { withExternal } from "./lib/external";
import categories from "./data/categories.json";
import rawListing from "./data/listing.json";
import { brandLinks } from "@/shared/config/site";

const products = rawProducts.map(withExternal);
const listing = rawListing.map(withExternal);
const names = new Map(categories.map((c) => [c.slug.split("/").pop(), c.name]));
const withNames = (p) => ({ ...p, categoryNames: p.categories.map((s) => names.get(s)).filter(Boolean) });

export const homeProducts = ["ascolit-fixobond-plus", "ardex-endura-wpm-300", "ardex-endura-wpm-200", "platinum-star-plus"]
  .map((slug) => products.find((p) => p.slug === slug))
  .filter(Boolean)
  .map(withNames);

const PER_PAGE = 15;
const listed = listing.map(withNames);
export const productPageCount = Math.ceil(listed.length / PER_PAGE);

export function getProductPage(page) {
  const start = (page - 1) * PER_PAGE;
  return { products: listed.slice(start, start + PER_PAGE), page, pages: productPageCount, total: listed.length, first: start + 1 };
}

export { default as ProductList } from "./components/ProductList";

export const productSlugs = products.map((p) => p.slug);

export function getProduct(slug) {
  const product = products.find((p) => p.slug === slug);
  const categoryLinks = product.categories.map((s) => {
    const category = categories.find((c) => c.slug.split("/").pop() === s);
    return category && { name: category.name, href: `/product-category/${category.slug}/` };
  }).filter(Boolean);
  const brands = product.brands.map((s) => {
    const link = brandLinks.find((b) => b.slug === s);
    return { name: s.replaceAll("-", " "), href: `/brand/${s}/`, logo: link?.logo ?? null };
  });
  const related = product.related.map((s) => products.find((p) => p.slug === s)).filter(Boolean).map(withNames);
  return { product, categories: categoryLinks, brands, related };
}

export { default as ProductDetail } from "./components/ProductDetail";
export { groupParams, getGroupPage } from "./lib/groups";
export { default as Finder } from "./components/Finder";

export const catalog = Object.fromEntries(products.map((p) => [p.slug, { title: p.title, image: p.image?.src ?? p.images?.[0]?.src ?? null }]));
