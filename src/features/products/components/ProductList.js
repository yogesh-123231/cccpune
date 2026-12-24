import Link from "next/link";
import PageTitle from "@/shared/components/ui/PageTitle";
import Pagination from "@/shared/components/ui/Pagination";
import ProductCard from "@/shared/components/ui/ProductCard";
import { site, brandLinks } from "@/shared/config/site";

function Box({ title, links }) {
  return (
    <section className="bg-soft p-6">
      <h2 className="mb-3 text-lg">{title}</h2>
      <ul className="space-y-2 text-sm">
        {links.map(([label, href]) => <li key={href}><Link href={href} className="hover:text-primary touch:text-primary">{label}</Link></li>)}
      </ul>
    </section>
  );
}

export default function ProductList({ title = "Products", base = "/products/", products, page, pages, total, first }) {
  const categories = site.menu.find((m) => m.label === "Products").children.map((c) => [c.label, c.href]);
  const brands = brandLinks.map((b) => [b.slug.replaceAll("-", " "), b.href]);
  return (
    <main>
      <PageTitle title={title} />
      <div className="mx-auto grid max-w-content gap-8 px-4 py-16 lg:grid-cols-[270px_1fr] xl:px-0">
        <aside className="order-last space-y-6 capitalize lg:order-first">
          <Box title="Product categories" links={categories} />
          <Box title="Brands" links={brands} />
        </aside>
        <div>
          <p className="mb-6 text-sm">{total ? `Showing ${first}–${first + products.length - 1} of ${total} results` : "No products were found matching your selection."}</p>
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {products.map((p) => <ProductCard key={p.slug} product={p} />)}
          </div>
          {pages > 1 && <Pagination base={base} page={page} total={pages} />}
        </div>
      </div>
    </main>
  );
}
