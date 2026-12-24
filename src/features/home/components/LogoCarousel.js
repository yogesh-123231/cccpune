"use client";
import { useRef } from "react";
import Picture from "@/shared/components/ui/Picture";

export default function LogoCarousel({ logos, label, partners = false }) {
  const drag = useRef(null);
  return (
    <ul tabIndex={0} aria-label={label}
      className={`mx-auto mt-10 flex max-w-content cursor-grab snap-x snap-mandatory select-none overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${partners ? "xl:gap-8" : ""}`}
      onKeyDown={(event) => {
        const row = event.currentTarget;
        const step = row.children[1].offsetLeft - row.children[0].offsetLeft;
        const delta = { ArrowLeft: -step, ArrowRight: step, Home: -row.scrollWidth, End: row.scrollWidth }[event.key];
        if (delta === undefined) return;
        event.preventDefault();
        row.scrollLeft += delta;
      }}
      onPointerDown={(event) => {
        if (event.pointerType !== "mouse" || event.button !== 0) return;
        const row = event.currentTarget;
        drag.current = row.scrollLeft + event.clientX;
        row.setPointerCapture(event.pointerId);
        row.style.scrollSnapType = "none";
      }}
      onPointerMove={(event) => {
        if (drag.current !== null) event.currentTarget.scrollLeft = drag.current - event.clientX;
      }}
      onLostPointerCapture={(event) => {
        drag.current = null;
        event.currentTarget.style.scrollSnapType = "";
      }}>
      {logos.map((logo) => (
        <li key={logo.name} className={`w-1/2 shrink-0 snap-start px-4 md:w-1/4 lg:w-1/6 ${partners ? "xl:w-[calc((100%_-_10rem)/6)] xl:px-0" : ""}`}>
          <Picture src={logo.src} alt={logo.name} className="pointer-events-none h-24 w-full" />
        </li>
      ))}
    </ul>
  );
}
