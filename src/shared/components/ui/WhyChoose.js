"use client";
import { useState } from "react";
import LineIcon from "./LineIcon";
import SectionHeading from "@/shared/components/ui/SectionHeading";

function Column({ items, initial, icons }) {
  const [open, setOpen] = useState(initial);
  return (
    <div>
      {items.map(([title, text], i) => (
        <div key={title} className={`border-t border-black/10 px-8 py-5 lg:px-16 ${open === i ? "bg-primary text-white" : ""}`}>
          <button type="button" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}
            className={`flex w-full items-center gap-4 text-left font-heading text-lg font-semibold ${open === i ? "underline" : "text-ink"}`}>
            <LineIcon name={icons[i]} className={open === i ? "shrink-0" : "shrink-0 text-primary"} />
            {title}
          </button>
          {open === i && <p className="mt-3 text-[15px]">{text}</p>}
        </div>
      ))}
    </div>
  );
}

export default function WhyChoose({ items }) {
  return (
    <section className="px-4 py-10">
      <SectionHeading size="lg:text-[40px] lg:leading-[65px]" eyebrow="Why Choose us?" title="Construction Chemicals Corporation is a reliable partner">
        Construction Chemicals Corporation is a reliable partner for all your construction chemical needs. Here’s why you should choose us:
      </SectionHeading>
      <div className="mx-auto mt-10 grid max-w-content items-start gap-x-8 lg:grid-cols-2">
        <Column items={items.slice(0, 3)} icons={["chart", "target", "trophy"]} initial={0} />
        <Column items={items.slice(3)} icons={["target", "chart", "trophy"]} initial={2} />
      </div>
      <p className="mx-auto mt-8 max-w-content text-center text-lg leading-8">At Construction Chemicals Corporation, we are dedicated to helping our customers build sustainable, healthy structures that stand the test of time. Choose us for your construction chemical needs, and we’ll ensure you receive the highest quality products and services every time.</p>
    </section>
  );
}
