"use client";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function HeroSlider({ slides }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setTimeout(() => setIndex((index + 1) % slides.length), 9000);
    return () => clearTimeout(id);
  }, [index, slides.length]);

  return (
    <section className="relative h-[500px] overflow-hidden bg-ink text-white lg:h-[650px]">
      {slides.map((s, i) => (
        <div key={s.title} inert={i !== index} className={`absolute inset-0 transition-opacity duration-1000 ${i === index ? "opacity-100" : "opacity-0"}`}>
          <img src={s.image} alt="" className="absolute inset-0 size-full object-cover" />
          <div className="absolute inset-0 bg-black/40" />
          <div key={i === index ? "on" : "off"} className="relative mx-auto hidden h-full md:flex max-w-content flex-col items-start justify-center px-4 xl:px-0">
            <p className="[animation:hero-skew_1000ms_800ms_both] motion-reduce:[animation:none] relative mb-4 px-7 py-1 uppercase text-secondary">
              <span className="absolute inset-0 -skew-x-20 bg-[#1b1b1b]" /><span className="relative">{s.label}</span>
            </p>
            <h2 className="[animation:hero-left_1300ms_1300ms_both] motion-reduce:[animation:none] max-w-[800px] text-[38px] leading-[1.1] text-white lg:text-[80px] lg:leading-[88px]">{s.title}</h2>
            <p className="[animation:hero-up_1000ms_1600ms_both] motion-reduce:[animation:none] mt-5 max-w-[680px]">{s.text}</p>
            <Link href="/contact-us/" className="[animation:hero-up_1000ms_1900ms_both] motion-reduce:[animation:none] relative mt-10 px-9 py-3 text-sm font-medium">
              <span className="absolute inset-0 -skew-x-20 bg-primary" /><span className="relative">Contact us</span>
            </Link>
          </div>
        </div>
      ))}
      <div className="absolute inset-x-0 bottom-9 flex justify-center gap-4">
        {slides.map((s, i) => (
          <button key={s.title} type="button" aria-label={`Slide ${i + 1}`} aria-current={i === index} onClick={() => setIndex(i)}
            className={`grid size-6 place-items-center rounded-full border ${i === index ? "border-white" : "border-transparent"}`}>
            <span className="size-1.5 rounded-full bg-white" />
          </button>
        ))}
      </div>
    </section>
  );
}
