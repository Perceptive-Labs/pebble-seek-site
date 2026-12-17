"use client";

import { useEffect } from "react";

/**
 * The hero loop is several CSS animations (cursor, click, status pill, row, toast) that must stay
 * in step. If one element mounts or re-renders later (e.g. the scaled screen measuring itself),
 * its animation would start late and the pill could flip before the cursor arrives. This lines
 * every hero-* animation up on the cursor's clock.
 */
export function HeroLoopSync() {
  useEffect(() => {
    const sync = () => {
      const anims = document
        .getAnimations()
        .filter((a): a is CSSAnimation => a instanceof CSSAnimation && a.animationName.startsWith("hero-"));
      const lead = anims.find((a) => a.animationName === "hero-cursor");
      if (!lead || lead.startTime == null) return;
      for (const a of anims) if (a !== lead) a.startTime = lead.startTime;
    };
    sync();
    const timers = [300, 1200, 3000].map((ms) => window.setTimeout(sync, ms));
    return () => timers.forEach(clearTimeout);
  }, []);
  return null;
}
