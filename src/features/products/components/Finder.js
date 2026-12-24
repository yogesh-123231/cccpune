import Link from "next/link";
import PageTitle from "@/shared/components/ui/PageTitle";
import Picture from "@/shared/components/ui/Picture";
import { brandLinks } from "@/shared/config/site";

const areas = [["Roofs", "roofs"], ["Toilet", "toilets"], ["Basement", "basement"], ["Retaining wall", "retaining-wall"], ["External Walls", "walls"], ["Podium", "podium"], ["Water Tank", "tanks"], ["Lift Pit", "lift-pit"], ["Dry Balcony", "dry-balcony"]];
const works = [["1. Water Proofing", true], ["2. Concrete Repairs", true], ["3. Plaster / Screed", false]];

function Step({ number, title, children }) {
  return (
    <section className="bg-soft p-6">
      <h3 className="mb-5 text-lg"><span className="mr-2 text-primary">{number}</span>{title}</h3>
      {children}
    </section>
  );
}

export default function Finder() {
  return (
    <main>
      <PageTitle title="Find Your Product" />
      <div className="mx-auto max-w-content px-4 py-16 xl:px-0">
        <h2 className="mb-10 text-center text-[28px] leading-tight md:text-[32px] lg:text-[40px]">Find Right Product You Need</h2>
        <div className="grid items-start gap-6 lg:grid-cols-3">
          <Step number="01." title="Find Type of Work">
            <p className="text-sm">Type of work</p>
            {works.map(([work]) => <p key={work} className="py-1 text-ink">{work}</p>)}
          </Step>
          <Step number="02." title="Select Area to Work on">
            <ul className="space-y-2">
              {areas.map(([label, slug]) => <li key={slug}><Link href={`/product-tag/waterproofing-${slug}/`} className="text-ink hover:text-primary touch:text-primary">{label}</Link></li>)}
            </ul>
          </Step>
          <Step number="03." title="Select Right Brand">
            <div className="grid grid-cols-2 gap-4">
              {brandLinks.map((b) => <Link key={b.slug} href={b.href} aria-label={b.slug} className="bg-white p-3"><Picture src={b.logo} alt={b.slug} className="h-12 w-full" /></Link>)}
            </div>
          </Step>
        </div>
      </div>
    </main>
  );
}
