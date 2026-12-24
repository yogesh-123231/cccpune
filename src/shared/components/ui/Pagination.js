import Link from "next/link";

export default function Pagination({ base, page, total }) {
  return (
    <nav aria-label="Pages" className="mt-12 flex justify-center gap-3">
      {Array.from({ length: total }, (_, i) => i + 1).map((n) => (
        <Link key={n} href={n === 1 ? base : `${base}page/${n}/`} aria-current={n === page ? "page" : undefined}
          className={`grid size-11 place-items-center rounded-full font-semibold ${n === page ? "bg-primary text-white" : "bg-soft text-ink"}`}>{n}</Link>
      ))}
    </nav>
  );
}
