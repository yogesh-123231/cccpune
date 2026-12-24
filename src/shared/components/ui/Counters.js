"use client";
import { useEffect, useRef, useState } from "react";

export default function Counters({ items }) {
  const ref = useRef(null);
  const [progress, setProgress] = useState(1); // final values without JavaScript

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      const tick = (now) => {
        const p = Math.min(1, Math.max(0, (now - start) / 2000));
        setProgress(p);
        if (p < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    });
    observer.observe(ref.current);
    return () => { observer.disconnect(); cancelAnimationFrame(frame); };
  }, []);

  return (
    <section ref={ref} className="mx-auto max-w-content px-4 pb-20 pt-10 text-center lg:pb-[160px]">
      <h3 className="text-[22px]">We are happy for our achievement</h3>
      <dl className="mt-12 grid gap-10 grid-cols-2 max-md:grid-cols-1 max-md:gap-12 lg:grid-cols-4">
        {items.map((c) => (
          <div key={c.label} className="flex flex-col-reverse gap-3">
            <dt>{c.label}</dt>
            <dd className="font-heading text-[42px] font-bold leading-none text-ink">{Math.round(c.value * progress)}{c.suffix}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
