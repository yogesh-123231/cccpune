import Link from "next/link";
import PageTitle from "@/shared/components/ui/PageTitle";
import Picture from "@/shared/components/ui/Picture";
import projects from "./data/projects.json";
import lists from "./data/lists.json";

const wrap = "mx-auto max-w-content px-4";
const find = (slug) => projects.find((p) => p.slug === slug);
export const projectSlugs = projects.map((p) => p.slug);
export const projectTitle = (slug) => find(slug)?.title;

export function ProjectList({ kind }) {
  const title = { "ongoing-projects": "Ongoing Projects", "completed-projects": "Completed Projects" }[kind] ?? "Portfolio";
  const slugs = lists[kind] ?? projectSlugs;
  return (
    <main>
      <PageTitle title={title} />
      <ul className={`${wrap} grid gap-6 py-16 md:grid-cols-2 lg:grid-cols-3`}>
        {slugs.map((slug) => {
          const p = find(slug);
          const name = p?.title ?? slug.replace(/-/g, " ");
          const card = (
            <>
              <Picture src={p?.images[0]?.src} alt={name} className="h-60 w-full bg-soft" />
              <span className="mt-3 block text-xs text-teal">{title}</span>
              <span className="block font-heading text-lg font-bold capitalize text-ink">{name}</span>
            </>
          );
          return <li key={slug} className="transition-shadow touch:shadow-xl">{p ? <Link href={`/portfolio/${slug}/`}>{card}</Link> : card}</li>;
        })}
      </ul>
    </main>
  );
}

/* The captured strings run: title, intro, then "Label:" followed by its values. */
function fields(strings) {
  const out = [];
  for (const s of strings.slice(2)) {
    if (/^(Prev|Next) Project$/.test(s)) continue;
    if (s.endsWith(":")) out.push([s, []]);
    else out.at(-1)?.[1].push(s);
  }
  return out;
}

export function ProjectDetail({ slug }) {
  const i = projects.findIndex((p) => p.slug === slug);
  const p = projects[i];
  return (
    <main>
      <PageTitle title={p.title} />
      <div className={`${wrap} grid gap-10 py-16 lg:grid-cols-2`}>
        <div>
          <h2 className="text-[28px]">{p.title}</h2>
          <p className="mt-4">{p.strings[1]}</p>
          <dl className="mt-8 grid grid-cols-2 gap-6">
            {fields(p.strings).map(([label, values], n) => (
              <div key={n}><dt className="font-bold text-ink">{label}</dt><dd>{values.join(" ")}</dd></div>
            ))}
          </dl>
        </div>
        <div className="space-y-6">
          {p.images.map((img, n) => <Picture key={n} src={img.src} alt={p.title} className="h-72 w-full bg-soft" />)}
        </div>
      </div>
      <nav className={`${wrap} flex justify-between border-t border-black/10 py-6`}>
        {[[i - 1, "Prev Project"], [i + 1, "Next Project"]].map(([n, label]) => projects[n]
          ? <Link key={label} href={`/portfolio/${projects[n].slug}/`}>{label}</Link> : <span key={label} />)}
      </nav>
    </main>
  );
}
