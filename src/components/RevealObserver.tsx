"use client";

import { useEffect } from "react";

/**
 * Reveals every `[data-reveal]` element the first time it scrolls into view (sets `data-shown`).
 * Content is only hidden once this has run (it adds `.reveal-ready`), so it can never stay hidden.
 */
export function RevealObserver() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]:not([data-shown])"));
    if (!("IntersectionObserver" in window)) return; // nothing was hidden, so nothing to do
    // Anything already on screen is shown straight away; only then may the CSS hide the rest.
    for (const el of els) {
      if (el.getBoundingClientRect().top < window.innerHeight) el.setAttribute("data-shown", "");
    }
    document.documentElement.classList.add("reveal-ready");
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
