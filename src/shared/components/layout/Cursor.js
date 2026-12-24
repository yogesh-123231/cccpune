"use client";
import { useEffect, useRef } from "react";

/* Follower dot from the theme: 24px, primary at 25%, 0.2s trail, mouse only, 992px and up. */
export default function Cursor() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    const move = (e) => {
      if (e.pointerType !== "mouse") return;
      el.style.transform = `translate(${e.clientX - 12}px, ${e.clientY - 12}px)`;
      el.style.opacity = "1";
      el.dataset.active = String(!!e.target.closest?.("a, button, [role=tab]"));
    };
    const down = () => { el.dataset.down = "true"; };
    const up = () => { el.dataset.down = "false"; };
    const leave = () => { el.style.opacity = "0"; };
    const events = [["pointermove", move], ["pointerdown", down], ["pointerup", up]];
    events.forEach(([n, f]) => window.addEventListener(n, f, { passive: true }));
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      events.forEach(([n, f]) => window.removeEventListener(n, f));
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <div ref={ref} aria-hidden="true" className="group pointer-events-none fixed left-0 top-0 z-[999999] hidden size-6 opacity-0 transition-transform duration-200 ease-[cubic-bezier(0.165,0.84,0.44,1)] motion-reduce:hidden lg:block">
      <span className="block size-full rounded-full bg-primary opacity-25 transition-transform duration-300 group-data-[active=true]:shadow-[0_0_8px_rgba(0,0,0,0.12)] group-data-[down=true]:scale-[0.8]" />
    </div>
  );
}
