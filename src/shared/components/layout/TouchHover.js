"use client";

import { useEffect } from "react";

export default function TouchHover() {
  useEffect(() => {
    let active = new Set();
    let frame, timer, point;

    function update() {
      frame = null;
      const next = new Set();
      const hit = point && document.elementFromPoint(point.clientX, point.clientY);
      if (hit && !hit.closest("[data-no-touch-hover]")) {
        next.add(hit);
        for (let el = hit.parentElement; el; el = el.parentElement) {
          if (el.matches("a, button, h3, .group, .product-card, [class*='touch:']")) next.add(el);
        }
      }
      for (const el of active) if (!next.has(el)) el.removeAttribute("data-touch-hover");
      for (const el of next) if (!active.has(el)) el.setAttribute("data-touch-hover", "");
      active = next;
    }

    function clear() {
      clearTimeout(timer);
      cancelAnimationFrame(frame);
      point = null;
      update();
    }

    function track(event) {
      if (event.touches.length !== 1) return clear();
      clearTimeout(timer);
      point = event.touches[0];
      frame ??= requestAnimationFrame(update);
    }

    function end() {
      clearTimeout(timer);
      timer = setTimeout(clear, 600);
    }

    const events = { touchstart: track, touchmove: track, touchend: end, touchcancel: clear };
    for (const [name, handler] of Object.entries(events)) {
      document.addEventListener(name, handler, { passive: true, capture: true });
    }
    return () => {
      for (const [name, handler] of Object.entries(events)) {
        document.removeEventListener(name, handler, true);
      }
      clear();
    };
  }, []);

  return null;
}
