"use client";
import { useState } from "react";

export default function Tabs({ tabs }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="mt-14">
      <div role="tablist" className="flex justify-center gap-4 border-b border-black/5">
        {tabs.map(([label], i) => (
          <button key={label} type="button" role="tab" aria-selected={open === i} onClick={() => setOpen(i)}
            className={`px-5 py-2 text-sm font-semibold md:px-7 ${open === i ? "bg-primary text-white" : "bg-soft text-ink"}`}>{label}</button>
        ))}
      </div>
      {tabs.map(([label, content], i) => <div key={label} role="tabpanel" hidden={open !== i} className="py-8">{content}</div>)}
    </div>
  );
}
