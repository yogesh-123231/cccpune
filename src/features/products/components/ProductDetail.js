import Link from "next/link";
import { FaFacebookF, FaTwitter, FaPinterestP, FaLinkedinIn } from "react-icons/fa";
import ZoomImage from "./ZoomImage";
import Picture from "@/shared/components/ui/Picture";
import ProductCard from "@/shared/components/ui/ProductCard";
import BuyBox from "./BuyBox";
import Tabs from "./Tabs";

const shares = [
  ["Facebook", FaFacebookF, "https://www.facebook.com/sharer/sharer.php?u="],
  ["Twitter", FaTwitter, "https://twitter.com/intent/tweet?url="],
  ["Pinterest", FaPinterestP, "https://pinterest.com/pin/create/button/?url="],
  ["LinkedIn", FaLinkedinIn, "https://www.linkedin.com/shareArticle?url="],
];

export default function ProductDetail({ product, categories, brands, related }) {
  const url = encodeURIComponent(`https://cccpune.com/product/${product.slug}/`);
  const description = product.description.replace(/^<h2>Description<\/h2>/, "");
  const brandList = brands.map((b) => (
    <Link key={b.href} href={b.href} aria-label={b.name} className="block w-fit">
      <Picture src={b.logo} alt={b.name} className="h-16 w-40" />
    </Link>
  ));
  const tabs = [
    ["Description", <div key="d" className="rich" dangerouslySetInnerHTML={{ __html: description }} />],
    ...(brands.length ? [["Brand", <div key="b">{brandList}</div>]] : []),
    ["Reviews (0)", <p key="r">There are no reviews yet.</p>],
  ];
  return (
    <main className="mx-auto max-w-content px-4 py-14 xl:px-0">
      <h1 className="mb-12 text-center text-[32px] leading-tight lg:text-[48px]">{product.title}</h1>
      <div className="grid items-start gap-10 md:grid-cols-2 md:gap-6 lg:grid-cols-[670px_1fr] lg:gap-10">
        <ZoomImage name={product.title} brand={product.brands[0]} src={product.image?.src} alt={product.title} className="aspect-square w-full p-6 shadow-[0_5px_30px_rgba(0,0,0,0.07)]" />
        <div>
          <div className="rich" dangerouslySetInnerHTML={{ __html: product.excerpt }} />
          <BuyBox slug={product.slug} />
          {categories.length > 0 && (
            <p className="mt-6 border-y border-black/10 py-4 text-sm">Category: {categories.map((c, i) => (
              <span key={c.href}>{i > 0 && ", "}<Link href={c.href} className="text-ink">{c.name}</Link></span>
            ))}</p>
          )}
          <div className="my-4 flex items-center gap-4 text-sm">Share:
            {shares.map(([label, Icon, base]) => <a key={label} href={base + url} target="_blank" rel="noreferrer" aria-label={label} className="text-ink"><Icon /></a>)}
          </div>
          {brandList}
        </div>
      </div>
      <Tabs tabs={tabs} />
      {related.length > 0 && (
        <section className="mt-8">
          <h2 className="mb-8 text-[22px]">Related products</h2>
          <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">{related.map((p) => <ProductCard key={p.slug} product={p} />)}</div>
        </section>
      )}
    </main>
  );
}
