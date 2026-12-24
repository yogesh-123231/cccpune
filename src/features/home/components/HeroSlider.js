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
    <section className="relative grid grid-cols-1 min-h-[560px] md:min-h-0 md:h-[500px] overflow-hidden bg-ink text-white lg:h-[650px]">
      {slides.map((s, i) => (
        <div key={s.title} inert={i !== index} className={`relative col-start-1 row-start-1 transition-opacity duration-1000 ${i === index ? "opacity-100" : "opacity-0"}`}>
          <img src={s.image} alt="" className="absolute inset-0 size-full object-cover max-md:object-[65%_center]" />
          <div className="absolute inset-0 md:bg-black/40 max-md:bg-linear-to-r max-md:from-black/80 max-md:to-black/50" />
          <div key={i === index ? "on" : "off"} className="relative mx-auto flex h-full max-md:pt-10 max-md:pb-24 max-w-content flex-col items-start justify-center px-5 md:px-4 xl:px-0">
            <p className="[animation:hero-skew_1000ms_800ms_both] motion-reduce:[animation:none] relative mb-4 max-md:text-xs max-md:px-3 md:px-7 py-1 uppercase text-secondary">
              <span className="absolute inset-0 -skew-x-20 bg-[#1b1b1b]" /><span className="relative">{s.label}</span>
            </p>
            <h2 className="[animation:hero-left_1300ms_1300ms_both] motion-reduce:[animation:none] max-w-[800px] text-[clamp(32px,9vw,36px)] leading-[1.15] md:text-[38px] md:leading-[1.1] text-white lg:text-[80px] lg:leading-[88px]">{s.title}</h2>
            <p className="[animation:hero-up_1000ms_1600ms_both] motion-reduce:[animation:none] mt-5 max-md:text-[15px] max-md:leading-[1.6] max-w-[680px]">{s.text}</p>
            <Link href="/contact-us/" className="[animation:hero-up_1000ms_1900ms_both] motion-reduce:[animation:none] relative max-md:min-h-11 max-md:mt-6 md:mt-10 px-9 py-3 text-sm font-medium">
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
