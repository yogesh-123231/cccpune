import record from "../data/external-images.json";

// Pictures from outside the capture. Edit data/external-images.json to add, swap or remove one.
export function withExternal(product) {
  const entry = record[product.slug];
  const src = entry?.file || entry?.url;
  return src && !product.image?.src ? { ...product, image: { src } } : product;
}
