"use client";
import { useState } from "react";

export default function Tabs({ items }) {
  const [active, setActive] = useState(0);
  return (
    <div className="mt-10 grid gap-6 lg:grid-cols-[160px_1fr]">
      <div role="tablist" className="flex flex-wrap items-start gap-x-6 gap-y-3 lg:flex-col">
        {items.map(([title], i) => (
          <button key={title} type="button" role="tab" aria-selected={active === i} onClick={() => setActive(i)}
            className={`font-heading text-lg font-bold ${active === i ? "text-teal" : "text-ink"}`}>{title}</button>
        ))}
      </div>
      <p role="tabpanel" className="text-sm leading-6">{items[active][1]}</p>
    </div>
  );
}
