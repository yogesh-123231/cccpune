import Link from "next/link";
import PageTitle from "@/shared/components/ui/PageTitle";
import { site, brandLinks } from "@/shared/config/site";

export const metadata = { title: "Blog" };

const categories = site.menu.find((m) => m.label === "Products").children;

// The captured /blog/ page has no posts; they are listed at /category/blog/.
export default function Page() {
  return (
    <main>
      <PageTitle title="Blog" />
      <div className="mx-auto grid max-w-content gap-12 px-4 py-16 lg:grid-cols-[1fr_300px]">
        <div>
          <h2 className="text-[48px] leading-tight">Nothing here</h2>
          <p className="mt-4">It seems we can’t find what you’re looking for. Perhaps searching can help.</p>
        </div>
        <aside className="space-y-8 text-sm capitalize">
          {[["Brands", brandLinks.map((b) => [b.slug.replaceAll("-", " "), b.href])], ["Product categories", categories.map((c) => [c.label, c.href])]].map(([title, links]) => (
            <section key={title}>
              <h2 className="mb-4 text-lg">{title}</h2>
              <ul className="space-y-3">{links.map(([label, href]) => <li key={href}><Link href={href} className="hover:text-primary touch:text-primary">{label}</Link></li>)}</ul>
            </section>
          ))}
        </aside>
      </div>
    </main>
  );
}
