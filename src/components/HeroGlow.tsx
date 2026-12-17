"use client";

import { useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

/**
 * The blue glow at the top of the hero. On devices with a mouse it drifts
 * after the pointer while it is over the hero, and eases back home when the
 * pointer leaves. Touch devices keep the static glow.
 */
export function HeroGlow() {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 90, damping: 20, mass: 0.7 });
  const sy = useSpring(y, { stiffness: 90, damping: 20, mass: 0.7 });

  useEffect(() => {
    const host = ref.current?.parentElement;
    if (!host || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    // Home is the glow's centre: horizontally centred, at the top edge of the hero.
    const move = (e: PointerEvent) => {
      const r = host.getBoundingClientRect();
      x.set(e.clientX - (r.left + r.width / 2));
      y.set(e.clientY - r.top);
    };
    const leave = () => {
      x.set(0);
      y.set(0);
    };
    host.addEventListener("pointermove", move);
    host.addEventListener("pointerleave", leave);
    return () => {
      host.removeEventListener("pointermove", move);
      host.removeEventListener("pointerleave", leave);
    };
  }, [x, y]);

  return (
    <motion.div
      ref={ref}
      aria-hidden
      style={{ x: sx, y: sy }}
      className="pointer-events-none absolute left-1/2 top-[-18rem] -z-10 -ml-[30rem] h-[36rem] w-[60rem] rounded-full bg-[radial-gradient(closest-side,rgb(37_99_235/0.16),transparent)] will-change-transform"
    />
  );
}
