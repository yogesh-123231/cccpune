import Link from "next/link";
import Picture from "./Picture";
import CardActions from "./CardActions";

export default function ProductCard({ product, home = false }) {
  const Wrap = product.noPage ? "div" : Link;
  return (
    <article style={home ? { position: "relative" } : undefined} className="product-card h-full rounded-lg bg-white p-5 text-center shadow-[0_5px_30px_rgba(0,0,0,0.07)]">
      <Wrap href={product.noPage ? undefined : `/product/${product.slug}/`}>
        <Picture name={product.title} brand={product.brands?.[0]} src={product.image?.src} alt={product.title} className="aspect-square w-full" />
        <p className="mt-4 text-sm leading-5">{product.categoryNames.join(", ")}</p>
        <h3 className="mt-2 text-lg">{product.title}</h3>
      </Wrap>
      <CardActions home={home} product={product} />
    </article>
  );
}
