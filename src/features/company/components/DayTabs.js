"use client";
import { useState } from "react";

export default function DayTabs({ days, events }) {
  const [active, setActive] = useState(0);
  return (
    <>
      <div role="tablist" className="mb-10 flex gap-10 overflow-x-auto">
        {days.map((day, d) => (
          <button key={day} type="button" role="tab" aria-selected={active === d} onClick={() => setActive(d)}
            className={`shrink-0 font-heading ${active === d ? "text-ink" : "text-black/40"}`}>
            <strong className="block text-lg">{day}</strong>
            <span className="text-sm">December {25 + d}, 2022</span>
          </button>
        ))}
      </div>
      <div role="tabpanel">
        {events.slice(active * 4, active * 4 + 4).map(([, time, title, , , , place]) => (
          <div key={time + title} className="mb-3 grid gap-2 bg-soft p-4 md:grid-cols-[90px_1fr_1fr] md:items-center">
            <span className="font-bold text-primary">{time}</span>
            <h3 className="text-base">{title}</h3>
            <p className="text-sm">{place}</p>
          </div>
        ))}
      </div>
    </>
  );
}
