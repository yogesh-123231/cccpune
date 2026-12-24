"use client";
import { useState } from "react";
import Picture from "@/shared/components/ui/Picture";

export default function ZoomImage({ src, alt, className, name, brand }) {
  const [zoom, setZoom] = useState(false);
  if (!src) return <Picture name={name} brand={brand} alt={alt} className={className} />;
  const move = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.firstChild.style.transformOrigin = `${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`;
  };
  return (
    <button type="button" aria-label={`Zoom ${alt}`} aria-pressed={zoom} onClick={() => setZoom(!zoom)} onMouseMove={move}
      className={`block overflow-hidden ${zoom ? "cursor-zoom-out" : "cursor-zoom-in"}`}>
      <img src={src} alt={alt} className={`block object-contain transition-transform ${zoom ? "scale-[2]" : ""} ${className}`} />
    </button>
  );
}
