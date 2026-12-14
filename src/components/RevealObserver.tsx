"use client";

import { useEffect } from "react";

/** Reveals every `[data-reveal]` element the first time it scrolls into view (sets `data-shown`). */
export function RevealObserver() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]:not([data-shown])"));
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.setAttribute("data-shown", ""));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.setAttribute("data-shown", "");
            io.unobserve(entry.target);
          }
        }
      },
      // Reveal as soon as the top edge is a little way into the screen. A ratio threshold
      // (e.g. 15%) left long blank gaps on phones, where sections stack into tall columns.
      { threshold: 0, rootMargin: "0px 0px -48px 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return null;
}
