"use client";

import { useLayoutEffect, useRef, useState, type ReactNode } from "react";

/**
 * Renders a product screen at its real design width and scales it down to fit the container,
 * so the app UI keeps its true proportions on every screen size (like a screenshot, but sharp).
 */
export function Scaled({ width, children, className = "" }: { width: number; children: ReactNode; className?: string }) {
  const outer = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const [box, setBox] = useState<{ scale: number; height: number | undefined }>({ scale: 1, height: undefined });

  useLayoutEffect(() => {
    const o = outer.current;
    const i = inner.current;
    if (!o || !i) return;
    const measure = () => {
      const scale = Math.min(1, o.clientWidth / width);
      setBox({ scale, height: i.offsetHeight * scale });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(o);
    ro.observe(i);
    return () => ro.disconnect();
  }, [width]);

  return (
    <div ref={outer} className={`relative w-full overflow-hidden ${className}`} style={{ height: box.height }}>
      <div ref={inner} style={{ width, transform: `scale(${box.scale})`, transformOrigin: "top left" }}>
        {children}
      </div>
    </div>
  );
}
