"use client";
import { useEffect, useRef } from "react";

// Theme "pxl-footer-fixed": from 1200px the footer is pinned to the bottom behind the page,
// and the page gets a bottom margin equal to the footer height so scrolling uncovers it.
export default function FooterReveal({ children }) {
  const ref = useRef(null);
  useEffect(() => {
    const main = document.getElementById("pxl-main");
    const el = ref.current;
    if (!main || !el) return;
    const apply = () => {
      // The standard footer reserves 91px for the compact nav and includes its own top gap.
      const navHeight = el.querySelector("[data-standard-footer]") ? 91 : 0;
      const fixed = window.innerWidth >= 1200 && el.offsetHeight <= window.innerHeight - navHeight;
      el.dataset.fixed = fixed ? "true" : "false";
      main.style.marginBottom = fixed ? `${el.offsetHeight}px` : "0px";
    };
    apply();
    const ro = new ResizeObserver(apply);
    ro.observe(el);
    window.addEventListener("resize", apply);
    return () => { ro.disconnect(); window.removeEventListener("resize", apply); main.style.marginBottom = ""; };
  }, []);
  return <div ref={ref} className="footer-reveal">{children}</div>;
}
