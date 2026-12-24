"use client";
import { useEffect, useRef, useState } from "react";
import SectionHeading from "@/shared/components/ui/SectionHeading";
import Picture from "@/shared/components/ui/Picture";

export default function Testimonials({ items }) {
  const [index, setIndex] = useState(0);
  const start = useRef(null);
  const change = (step) => setIndex((current) => (current + step + items.length) % items.length);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setTimeout(() => setIndex((index + 1) % items.length), 6000);
    return () => clearTimeout(id);
  }, [index, items.length]);
  const t = items[index];
  return (
    <section className="overflow-x-clip px-4 py-10">
      <SectionHeading eyebrow="Client’s Testimonials" title="What Client’s say about Us?" />
      <div className="relative mx-auto mt-10 grid max-w-content touch-pan-y touch-pinch-zoom select-none gap-5 md:grid-cols-2"
        onPointerDown={(event) => {
          if (!event.isPrimary || event.button !== 0 || event.target.closest("button")) return;
          start.current = [event.clientX, event.clientY];
          event.currentTarget.setPointerCapture(event.pointerId);
        }}
        onPointerCancel={() => { start.current = null; }}
        onPointerUp={(event) => {
          if (!start.current || !event.isPrimary) return;
          const [x, y] = start.current;
          start.current = null;
          const dx = event.clientX - x;
          if (Math.abs(dx) > Math.max(40, Math.abs(event.clientY - y))) change(dx < 0 ? 1 : -1);
        }}>
        <div className="absolute left-1/2 top-[330px] z-10 flex size-20 -translate-1/2 items-center justify-center rounded-full bg-primary md:top-1/2 lg:size-[110px]">
          {[-1, 1].map((step) => (
            <button key={step} type="button" aria-label={step < 0 ? "Previous testimonial" : "Next testimonial"}
              onClick={() => change(step)}
              className="grid h-14 w-9 place-items-center rounded-[50%] text-white focus:outline-1 focus:outline-white! lg:h-20 lg:w-12">
              <svg aria-hidden="true" width="15" height="18" viewBox="0 0 15 18" fill="currentColor" className={step < 0 ? "rotate-180" : ""}><path d="M1 1L14 9 1 17Z" /></svg>
            </button>
          ))}
        </div>
        <div className="pointer-events-none h-[320px] overflow-hidden md:h-full bg-soft md:-skew-x-6">
          {t.photo && <img src={t.photo} alt="" className="size-full object-cover md:scale-110 md:skew-x-6" />}
        </div>
        <blockquote className="flex min-h-[320px] flex-col justify-center bg-[#15171a] pointer-events-none px-8 pb-8 pt-14 text-white md:py-8 md:pl-14 md:-skew-x-6 lg:px-20">
          <div className="md:skew-x-6">
            <span aria-label="5 stars" className="mb-5 inline-block rounded-full bg-white/25 px-4 tracking-[4px] text-sky-500">{"\u2605".repeat(5)}</span>
            <p className="text-lg leading-[30px]">{t.quote}</p>
            <footer className="mt-6 flex items-center gap-4">
              <Picture src={t.face} alt={t.name} className="size-[60px] overflow-hidden rounded-full" />
              <div><strong className="block">{t.name}</strong><span className="text-sm text-white/60">{t.role}</span></div>
            </footer>
          </div>
        </blockquote>
      </div>
    </section>
  );
}
