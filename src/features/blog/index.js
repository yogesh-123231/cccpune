import Link from "next/link";
import PageTitle from "@/shared/components/ui/PageTitle";
import Picture from "@/shared/components/ui/Picture";
import { site } from "@/shared/config/site";
import posts from "./data/posts.json";

const categories = site.menu.find((m) => m.label === "Products").children;
export const postSlugs = posts.map((p) => p.slug);
export const postTitle = (slug) => posts.find((p) => p.slug === slug)?.title;

export function BlogList() {
  return (
    <main>
      <PageTitle title="Blog" />
      <div className="mx-auto grid max-w-content gap-12 px-4 py-16 lg:grid-cols-[1fr_300px]">
      <ul className="space-y-10">
        {posts.map((p) => (
          <li key={p.slug} className="border-b border-black/10 pb-8">
            {p.image && <Picture src={p.image} alt="" className="mb-4 w-full" />}
            <h2 className="text-2xl"><Link href={`/${p.slug}/`}>{p.title}</Link></h2>
            <Link href={`/${p.slug}/`} className="mt-3 inline-block text-teal">Read more</Link>
          </li>
        ))}
      </ul>
      <aside>
        <h2 className="mb-4 text-lg">Product categories</h2>
        <ul className="space-y-3 text-sm">
          {categories.map((c) => <li key={c.href}><Link href={c.href} className="hover:text-primary touch:text-primary">› {c.label}</Link></li>)}
        </ul>
      </aside>
      </div>
    </main>
  );
}

export function PostPage({ slug }) {
  const p = posts.find((x) => x.slug === slug);
  return (
    <main>
      <PageTitle title={p.title} />
      <article className="rich text-[#999] mx-auto max-w-[870px] px-4 py-16">
        {p.image && <Picture src={p.image} alt="" className="mb-6 w-full" />}
        <div dangerouslySetInnerHTML={{ __html: p.content }} />
      </article>
    </main>
  );
}
