import DayTabs from "./components/DayTabs";
import Link from "next/link";
import PageTitle from "@/shared/components/ui/PageTitle";
import Picture from "@/shared/components/ui/Picture";
import WhyChoose from "@/shared/components/ui/WhyChoose";
import Counters from "@/shared/components/ui/Counters";
import Tabs from "./components/Tabs";
import data from "./data/company.json";
import legal from "./data/legal.json";
import logos from "./data/clients.json";
import faqs from "./data/faqs.json";
import careers from "./data/careers.json";
import events from "./data/events.json";

const wrap = "mx-auto max-w-content px-4";

export function AboutPage({ reasons, counters }) {
  const { intro, more, tabs, values, faqs } = data.about;
  return (
    <main>
      <PageTitle title="About Us" />
      <section className={`${wrap} py-20 lg:py-28`}>
        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <h2 className="text-[38px] leading-[44px] lg:text-[44px] lg:leading-[50px]">Chemical Solutions for Sustainable Building</h2>
            {intro.map((p) => <p key={p} className="mt-4">{p}</p>)}
            <Link href="/contact-us/" className="mt-6 inline-block rounded-full bg-primary px-7 py-3 text-xs font-semibold text-white">Contact us</Link>
          </div>
          <div className="space-y-6">{more.map((p) => <p key={p}>{p}</p>)}</div>
        </div>
        <Tabs items={tabs} />
      </section>
      <WhyChoose items={reasons} />
      <Counters items={counters} />
      <section className="bg-soft py-24 lg:py-28">
        <div className={`${wrap} grid gap-6 max-md:gap-20 md:grid-cols-3`}>
          {values.map(([title, text]) => (
            <div key={title} className="bg-white px-8 py-10 text-center">
              <span className="mx-auto block size-20 rounded-full bg-primary" />
              <h3 className="mt-5 text-lg">{title}</h3>
              <p className="mt-3 text-sm leading-6">{text}</p>
            </div>
          ))}
        </div>
      </section>
      <section className={`${wrap} py-24`}>
        <div className="max-w-[780px]">
          <h2 className="text-[32px]">Frequently asked questions</h2>
          <p className="mt-3 mb-6">It’s no longer feasible to run a business, even a brick-and-mortar one, without a web presence.</p>
          {faqs.map(([q, answer]) => (
            <details key={q} name="faq" className="mb-3 rounded-2xl border border-black/10 px-6 py-3">
              <summary className="cursor-pointer font-heading font-bold text-ink">{q}</summary>
              <p className="pt-3 text-sm">{answer}</p>
            </details>
          ))}
        </div>
      </section>
      <AwardCards />
    </main>
  );
}

function AwardCards() {
  return (
    <ul className={`${wrap} grid gap-4 pb-20 md:grid-cols-3`}>
      {data.awards.map((a, i) => (
        <li key={i} className="flex flex-col items-center justify-between gap-10 p-3 transition-shadow touch:shadow-xl shadow-[0_0_8px_rgba(0,0,0,0.25)]">
          <Picture src={a.photo} alt="Certificate of appreciation" className="h-[240px] w-full max-md:h-[360px]" />
          <Picture src={a.logo} alt="" className="h-20 w-40" />
        </li>
      ))}
    </ul>
  );
}

export function AwardsPage() {
  return (
    <main>
      <PageTitle title="Awards" />
      <AwardCards />
    </main>
  );
}

export function DirectorPage({ contactForm }) {
  const { photo, email, sections } = data.director;
  return (
    <main>
      <PageTitle title="Director" bare />
      <div className={`${wrap} py-16`}>
        <h1 className="text-center text-[38px]">Pradeep Kulkarni</h1>
        <p className="mt-2 text-center">Founder &amp; CEO</p>
        <div className="mt-12 grid gap-10 max-md:mt-10 max-md:gap-20 md:grid-cols-2">
          <Picture src={photo} alt="Pradeep Kulkarni" className="w-full self-start" />
          <div>
            {sections.map(([title, paragraphs]) => (
              <section key={title} className="mb-8">
                <h3 className="mb-3 text-2xl">{title}</h3>
                {paragraphs.map((p) => <p key={p} className="mb-3 text-[15px]">{p}</p>)}
              </section>
            ))}
          </div>
        </div>
        <p aria-hidden="true" className="mt-16 max-md:mt-28 bg-gradient-to-b from-black/20 to-transparent bg-clip-text text-center font-heading text-[56px] font-bold leading-tight text-transparent lg:text-[130px]">Contact info</p>
        <div className="mt-10 grid gap-10 max-md:gap-20 md:grid-cols-[220px_1fr] lg:grid-cols-[300px_1fr]">
          <div>
            <h3 className="mb-4 text-2xl">Pradeep’s details:</h3>
            <a href={`mailto:${email}`}>{email}</a>
          </div>
          <div><h3 className="mb-4 text-2xl">Get in touch</h3>{contactForm}</div>
        </div>
      </div>
    </main>
  );
}

export function CompanyPage() {
  return (
    <main>
      <PageTitle title="Company" />
      <div className={`${wrap} py-16`}>
        {data.company.map(([tag, text], i) => tag === "h"
          ? <h2 key={i} className="mt-8 mb-4 text-[28px]">{text}</h2>
          : text.includes("•")
          ? <ul key={i} className="mb-4 list-disc space-y-2 pl-5">{text.split("•").map((t) => t.trim()).filter(Boolean).map((t) => <li key={t}>{t}</li>)}</ul>
          : <p key={i} className="mb-3">{text}</p>)}
      </div>
    </main>
  );
}

export function ClientsPage() {
  return (
    <main>
      <PageTitle title="Clients" />
      <ul className={`${wrap} grid grid-cols-2 gap-6 py-20 md:grid-cols-3 lg:grid-cols-6`}>
        {logos.map((l, i) => (
          <li key={i} className="flex h-28 items-center justify-center shadow-md">
            <Picture src={l.src ?? l.image ?? l} alt={l.alt ?? "Client logo"} className="h-20 w-full" />
          </li>
        ))}
      </ul>
    </main>
  );
}

export function FaqsPage() {
  return (
    <main>
      <PageTitle title="Frequently Asked Questions" />
      <div className="mx-auto max-w-[780px] px-4 py-16">
        <h2 className="fade-up mb-6 text-[30px] leading-tight">There’s more where that came from.</h2>
        <div className="fade-up">
        {faqs.map(([q, a]) => (
          <details key={q} name="faq" className="border-b border-black/10 py-7">
            <summary className="cursor-pointer font-heading font-bold text-ink">{q}</summary>
            <p className="pt-3 text-sm">{a}</p>
          </details>
        ))}
        </div>
      </div>
    </main>
  );
}

export function CareersPage() {
  return (
    <main>
      <PageTitle title="Careers" />
      <ul className={`${wrap} grid gap-6 py-16 md:grid-cols-2 lg:grid-cols-3 lg:gap-8`}>
        {careers.map((j) => (
          <li key={j.title} className="bg-white px-8 py-12 shadow-lg">
            <h3 className="text-lg">{j.title}</h3>
            {j.meta.filter((m) => m !== j.title).map((m) => <p key={m} className="mt-2 text-sm">{m}</p>)}
            <p className="my-4 text-sm">{j.text}</p>
            <Link href="/contact-us/" className="inline-block bg-primary px-6 py-2 text-xs font-semibold text-white">Apply now</Link>
          </li>
        ))}
      </ul>
    </main>
  );
}

export function EventsPage() {
  // Six day tabs in the original, four events each; the row date repeats "Dec 25", so the tab order is used.
  const days = ["First Day", "Second Day", "Third Day", "Forth Day", "Thursday", "Sixth Day"];
  return (
    <main>
      <PageTitle title="Events" />
      <div className={`${wrap} py-16`}>
        <DayTabs days={days} events={events} />
      </div>
    </main>
  );
}

export function LegalPage({ slug, title }) {
  return (
    <main>
      <PageTitle title={title} />
      <div className="mx-auto max-w-[870px] px-4 py-16">
        {legal[slug].map(([heading, text], i) => heading
          ? <h2 key={i} className="mt-8 mb-3 text-2xl">{text}</h2>
          : <p key={i} className="mb-3">{text}</p>)}
      </div>
    </main>
  );
}
