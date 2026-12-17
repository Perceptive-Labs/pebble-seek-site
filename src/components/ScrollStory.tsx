"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

export type Chapter = { id: string; kicker: string; title: string; body: string; visual: ReactNode };

/**
 * Scroll storytelling. Desktop: chapter text scrolls on the left while the matching product
 * screen is pinned on the right and cross-fades as each chapter reaches the middle of the screen.
 * Phones: a plain stack (text, then its screen) with no pinning.
 */
export function ScrollStory({ chapters, dark = false }: { chapters: Chapter[]; dark?: boolean }) {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLDivElement | null)[]>([]);
  const reduce = useReducedMotion();

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.index));
        }
      },
      { rootMargin: "-48% 0px -48% 0px" },
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  const muted = dark ? "text-white/35" : "text-faint";
  const strong = dark ? "text-white" : "text-ink";
  const body = dark ? "text-white/60" : "text-subtle";

  return (
    <div className="relative lg:grid lg:grid-cols-[minmax(0,0.78fr)_minmax(0,1.22fr)] lg:gap-14">
      {/* Left: chapters */}
      <div className="relative">
        {/* progress rail */}
        <div aria-hidden className={`absolute bottom-0 left-0 top-0 hidden w-px lg:block ${dark ? "bg-white/10" : "bg-line"}`}>
          <motion.div
            className="w-px bg-azure"
            animate={{ height: `${((active + 1) / chapters.length) * 100}%` }}
            transition={{ duration: reduce ? 0 : 0.6, ease: [0.16, 1, 0.3, 1] }}
          />
        </div>
        {chapters.map((c, i) => (
          <div
            key={c.id}
            id={`story-${c.id}`}
            ref={(el) => {
              refs.current[i] = el;
            }}
            data-index={i}
            className="scroll-mt-16 py-10 lg:flex lg:min-h-[78vh] lg:items-center lg:py-0 lg:pl-10"
          >
            <div className={`transition-opacity duration-500 ${i === active ? "lg:opacity-100" : "lg:opacity-35"}`}>
              <p className={`font-mono text-[11px] uppercase tracking-[0.18em] ${i === active ? "text-azure" : muted}`}>
                {String(i + 1).padStart(2, "0")} · {c.kicker}
              </p>
              <h3 className={`mt-4 font-display text-[2.1rem] font-normal leading-[1.05] tracking-[-0.02em] sm:text-[2.6rem] ${strong}`}>{c.title}</h3>
              <p className={`mt-4 max-w-md text-[17px] leading-relaxed ${body}`}>{c.body}</p>
            </div>
            {/* Phones/tablets: the screen sits under its text. */}
            <div className="mt-8 lg:hidden">{c.visual}</div>
          </div>
        ))}
      </div>

      {/* Right: pinned screen (desktop only) */}
      <div className="hidden lg:block">
        <div className="sticky top-[12vh] flex h-[76vh] items-center">
          <div className="relative w-full">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.div
                key={chapters[active].id}
                initial={reduce ? false : { opacity: 0, y: 24, scale: 0.985, filter: "blur(6px)" }}
                animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
                exit={reduce ? undefined : { opacity: 0, y: -16, scale: 0.99, filter: "blur(4px)" }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              >
                {chapters[active].visual}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
