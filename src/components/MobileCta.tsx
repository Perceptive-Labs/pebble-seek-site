"use client";

import { useEffect, useState } from "react";
import { TRY_IT_URL } from "@/lib/site";

/** Phones only: a slim "Try it out" bar that slides up once the hero has scrolled away. */
export function MobileCta() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white/95 px-4 py-3 backdrop-blur transition-transform duration-300 md:hidden ${
        show ? "translate-y-0" : "translate-y-full"
      }`}
      aria-hidden={!show}
    >
      <a
        href={TRY_IT_URL}
        tabIndex={show ? 0 : -1}
        className="flex h-11 w-full items-center justify-center gap-2 rounded-full bg-brand font-semibold text-white"
      >
        Try it out
        <svg aria-hidden viewBox="0 0 20 20" className="size-4" fill="none">
          <path d="M4 10h11m0 0-4.5-4.5M15 10l-4.5 4.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </a>
    </div>
  );
}
