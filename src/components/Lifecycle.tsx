"use client";

import { useRef } from "react";
import { assetPath } from "@/lib/site";
import { motion, useMotionValue, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { CalendarDays, Check, FileSpreadsheet, Mail, NotebookPen, SquareTerminal, Video } from "lucide-react";
import { Eyebrow } from "./ui";

/* ------------------------------------------------------------------ */
/* 1. Convergence: the scattered hiring stack pulls into one pipeline */
/* ------------------------------------------------------------------ */

const SCATTERED = [
  { icon: FileSpreadsheet, title: "candidates_final_v3.xlsx", note: "248 rows, no scores", x: 4, y: 6 },
  { icon: CalendarDays, title: "Calendar", note: "31 calls to schedule", x: 0, y: 30 },
  { icon: Mail, title: "Inbox", note: "Re: Re: interview time?", x: 6, y: 54 },
  { icon: Video, title: "AI interview tool", note: "Separate login, separate scores", x: 1, y: 78 },
  { icon: SquareTerminal, title: "Coding test site", note: "Results in another tab", x: 25, y: 0 },
  { icon: NotebookPen, title: "Interview notes", note: "“seemed good?”", x: 25, y: 84 },
];

const linePath = (c: (typeof SCATTERED)[number]) => {
  const x1 = (c.x / 100) * 1000 + 205;
  const y1 = (c.y / 100) * 470 + 30;
  return `M${x1} ${y1} C ${x1 + 120} ${y1}, 470 235, 560 235`;
};

/** A short bright segment that travels along one line toward the hub as the page scrolls. */
function Spark({ d, progress, i }: { d: string; progress: MotionValue<number>; i: number }) {
  // Lines start a little apart from each other, so the sparks arrive as a ripple, not in lockstep.
  const start = i * 0.07;
  const offset = useTransform(progress, [start, start + 0.6], [-0.22, 1]);
  const opacity = useTransform(progress, [start, start + 0.05, start + 0.55, start + 0.6], [0, 1, 1, 0]);
  const len = useMotionValue(0.22);
  const gap = useMotionValue(1);
  return (
    <motion.path
      d={d}
      stroke="url(#spark)"
      strokeWidth="2"
      strokeLinecap="round"
      className="drop-shadow-[0_0_5px_rgb(147_197_253/0.7)]"
      style={{ pathLength: len, pathSpacing: gap, pathOffset: offset, opacity }}
    />
  );
}

const PIPE = [
  ["Received", 248, "bg-line-strong"],
  ["AI screening interview", 64, "bg-r-mixed"],
  ["Coding round", 21, "bg-r-technical"],
  ["Team interview", 8, "bg-subtle"],
  ["Accepted", 2, "bg-ok"],
] as const;

export function Convergence() {
  const reduce = useReducedMotion();
  const wrap = useRef<HTMLDivElement>(null);
  // Scroll-driven (the visitor's own scrolling moves it), so it also runs with reduced motion on.
  const { scrollYProgress } = useScroll({ target: wrap, offset: ["start 0.8", "center 0.35"] });
  const progress = useTransform(scrollYProgress, (v) => v);
  const hubGlow = useTransform(progress, [0.45, 0.95], [0.35, 1]);
  const hubGlowScale = useTransform(progress, [0.45, 0.95], [0.85, 1.15]);
  const ease = [0.16, 1, 0.3, 1] as const;
  const view = { once: true, margin: "-15% 0px" };
  return (
    <div ref={wrap} aria-hidden className="relative mx-auto max-w-6xl">
      {/* Desktop: cards on the left, lines into the hub, one pipeline on the right. */}
      <div className="relative hidden aspect-[1000/470] md:block">
        <svg viewBox="0 0 1000 470" className="absolute inset-0 h-full w-full" fill="none">
          {SCATTERED.map((c, i) => (
            <motion.path
              key={c.title}
              d={linePath(c)}
              stroke="url(#conv)"
              strokeWidth="1.25"
              strokeDasharray="3 5"
              initial={reduce ? false : { pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 1 }}
              viewport={view}
              transition={{ duration: 0.9, delay: 0.15 + i * 0.06, ease }}
            />
          ))}
          {SCATTERED.map((c, i) => (
            <Spark key={c.title} d={linePath(c)} progress={progress} i={i} />
          ))}
          <defs>
            <linearGradient id="conv" x1="0" x2="1">
              <stop offset="0" stopColor="#9ca1ad" stopOpacity="0.45" />
              <stop offset="1" stopColor="#93c5fd" />
            </linearGradient>
            <linearGradient id="spark" x1="0" x2="1">
              <stop offset="0" stopColor="#dbeafe" />
              <stop offset="1" stopColor="#60a5fa" />
            </linearGradient>
          </defs>
        </svg>
        {SCATTERED.map((c, i) => {
          const Icon = c.icon;
          return (
            <motion.div
              key={c.title}
              className="absolute flex w-[200px] items-center gap-2.5 rounded-xl border border-line bg-white px-3 py-2.5 shadow-card"
              style={{ left: `${c.x}%`, top: `${c.y}%` }}
              initial={reduce ? false : { opacity: 0, y: 12, rotate: i % 2 ? 2 : -2 }}
              whileInView={{ opacity: 1, y: 0, rotate: i % 2 ? 1 : -1 }}
              viewport={view}
              transition={{ duration: 0.7, delay: i * 0.06, ease }}
            >
              <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-lg bg-canvas text-subtle">
                <Icon className="size-4" />
              </span>
              <span className="min-w-0">
                <span className="block truncate text-[12.5px] font-medium text-ink">{c.title}</span>
                <span className="block truncate text-[11px] text-faint">{c.note}</span>
              </span>
            </motion.div>
          );
        })}
        {/* Hub: a dark glass tile with a slowly circling blue edge, a soft glow and halo rings. */}
        <motion.div
          className="absolute left-[56%] top-1/2 size-[76px] -translate-x-1/2 -translate-y-1/2"
          initial={reduce ? false : { scale: 0.6, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={view}
          transition={{ duration: 0.6, delay: 0.55, ease }}
        >
          <motion.span style={{ opacity: hubGlow, scale: hubGlowScale }} className="absolute -inset-8 rounded-full bg-sky-300/30 blur-2xl" />
          <span className="absolute -inset-3.5 rounded-[30px] border border-azure/15 bg-white/40 backdrop-blur-sm" />
          <span className="absolute -inset-7 rounded-[40px] border border-azure/[0.08]" />
          <span className="absolute inset-0 overflow-hidden rounded-[22px] bg-gradient-to-b from-white/25 to-white/5 p-[1.5px] shadow-[0_18px_40px_-12px_rgb(37_99_235/0.55),0_6px_14px_-6px_rgb(7_8_12/0.5)]">
            <span className="absolute left-1/2 top-1/2 size-[180%] -translate-x-1/2 -translate-y-1/2 bg-[conic-gradient(from_0deg,transparent_0_55%,#93c5fd_75%,#2563eb_88%,transparent_100%)] motion-safe:animate-[spin_5s_linear_infinite]" />
            <span className="relative flex size-full items-center justify-center rounded-[21px] bg-[radial-gradient(120%_120%_at_30%_0%,#1f2d52_0%,#0b0e18_55%,#07080c_100%)] shadow-[inset_0_1px_0_rgb(255_255_255/0.14)]">
              {/* eslint-disable-next-line @next/next/no-img-element -- static export */}
              <img src={assetPath("/brand/mark-light.png")} alt="" width={40} height={40} className="size-10 brightness-0 invert drop-shadow-[0_0_10px_rgb(96_165_250/0.6)]" />
            </span>
          </span>
        </motion.div>
        {/* One pipeline */}
        <motion.div
          className="absolute right-0 top-1/2 w-[33%] -translate-y-1/2 rounded-2xl border border-line bg-white p-4 shadow-float"
          initial={reduce ? false : { opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={view}
          transition={{ duration: 0.8, delay: 0.7, ease }}
        >
          <PipelineCard />
        </motion.div>
      </div>

      {/* Phones: the stack, then the one pipeline. */}
      <div className="md:hidden">
        <div className="grid grid-cols-2 gap-2">
          {SCATTERED.map((c) => {
            const Icon = c.icon;
            return (
              <div key={c.title} className="flex items-center gap-2 rounded-xl border border-line bg-white px-2.5 py-2">
                <Icon className="size-4 shrink-0 text-subtle" />
                <span className="truncate text-[12px] text-ink">{c.title}</span>
              </div>
            );
          })}
        </div>
        <div className="my-4 flex justify-center">
          <span className="h-10 w-px bg-gradient-to-b from-line-strong to-azure" />
        </div>
        <div className="rounded-2xl border border-line bg-white p-4 shadow-float">
          <PipelineCard />
        </div>
      </div>
    </div>
  );
}

function PipelineCard() {
  return (
    <>
      <p className="flex items-center justify-between text-[12.5px] font-semibold text-ink">
        One pipeline
        <span className="font-mono text-[10.5px] font-normal text-faint">Senior Backend Engineer</span>
      </p>
      <ul className="mt-3 space-y-1.5">
        {PIPE.map(([name, n, dot]) => (
          <li key={name} className="flex items-center gap-2.5 rounded-lg bg-canvas px-2.5 py-1.5 text-[12px]">
            <span className={`size-1.5 rounded-full ${dot}`} />
            <span className="flex-1 text-ink">{name}</span>
            <span className="font-mono text-[11px] text-subtle">{n}</span>
          </li>
        ))}
      </ul>
    </>
  );
}

/* ------------------------------------------------------------------ */
/* 2. The whole hire: a pinned timeline that fills as you scroll        */
/* ------------------------------------------------------------------ */

const STEPS = [
  { name: "Open a role", detail: "Job + department" },
  { name: "Scorecard", detail: "Built from the JD" },
  { name: "Ranked applicants", detail: "Every resume scored" },
  { name: "Hiring rounds", detail: "Your stages & emails" },
  { name: "AI interview", detail: "Follow-ups, scored" },
  { name: "Coding round", detail: "Auto-checked" },
  { name: "Decision", detail: "All evidence, one view" },
  { name: "Role filled", detail: "Offer sent" },
];
const AI_STEP = 4;
const FILL_FROM = 0.34;
const FILL_TO = 0.86;

export function WholeHire() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const done = useMotionValue(1);
  // A function transform keeps progress in JS: Motion's accelerated scroll timelines mis-map these ranges.
  const live = useTransform(scrollYProgress, (v) => v);
  const p = reduce ? done : live;

  const bracket = useTransform(p, [0.04, 0.14], [0, 1]);
  const fill = useTransform(p, [FILL_FROM, FILL_TO], [0, 1]);
  const lineA = useTransform(p, [0.18, 0.28], [1, 0]);
  const lineB = useTransform(p, [0.26, 0.36], [0, 1]);

  return (
    <section ref={ref} aria-labelledby="whole-title" className="relative h-[280vh]">
      {/* Jump target for "Hire": lands where the timeline has filled to "Role filled". */}
      <div id="hire" aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-screen" />
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
        <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
          <div className="text-center">
            <Eyebrow>Beyond the AI interview</Eyebrow>
            <h2 id="whole-title" className="relative mx-auto mt-5 h-[2.3em] max-w-4xl text-[2.4rem] leading-[1.05] sm:h-[2.2em] sm:text-6xl lg:h-[1.15em]">
              <motion.span style={{ opacity: lineA }} className="absolute inset-x-0 top-0">
                Most AI interview tools do <em className="italic text-subtle">one step.</em>
              </motion.span>
              <motion.span style={{ opacity: lineB }} className="absolute inset-x-0 top-0">
                PebbleSeek runs <em className="text-glow italic">the whole hire.</em>
              </motion.span>
            </h2>
            <p className="mx-auto mt-3 hidden max-w-xl text-lg text-subtle [@media(min-height:740px)]:block">
              From opening the role to filling it: your pipeline, your rounds, every candidate tracked, and the AI interview built in.
            </p>
          </div>

          {/* Desktop: horizontal rail */}
          <div className="relative mt-16 hidden md:block">
            <motion.div
              style={{ opacity: bracket, left: `${(AI_STEP / (STEPS.length - 1)) * 100}%` }}
              className="absolute -top-12 flex -translate-x-1/2 flex-col items-center"
            >
              <span className="whitespace-nowrap rounded-full bg-canvas px-3 py-1 text-[12px] text-subtle ring-1 ring-line">
                Where most AI interview tools stop
              </span>
              <span className="mt-1 h-4 w-px bg-line-strong" />
            </motion.div>
            <div className="relative mx-[calc(100%/16)] h-1 rounded-full bg-line">
              <motion.div style={{ scaleX: fill }} className="absolute inset-0 origin-left rounded-full bg-gradient-to-r from-brand via-azure to-sky" />
            </div>
            <ol className="relative -mt-[13px] grid grid-cols-8">
              {STEPS.map((s, i) => (
                <StepNode key={s.name} p={p} i={i} step={s} />
              ))}
            </ol>
          </div>

          {/* Phones: vertical rail */}
          <div className="relative mx-auto mt-8 max-w-xs md:hidden">
            <div className="absolute bottom-3 left-[11px] top-3 w-0.5 rounded-full bg-line">
              <motion.div style={{ scaleY: fill }} className="absolute inset-0 origin-top rounded-full bg-gradient-to-b from-brand via-azure to-sky" />
            </div>
            <ol className="relative space-y-2.5 [@media(min-height:740px)]:space-y-3.5">
              {STEPS.map((s, i) => (
                <StepNode key={s.name} p={p} i={i} step={s} vertical />
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}

function StepNode({ p, i, step, vertical = false }: { p: MotionValue<number>; i: number; step: (typeof STEPS)[number]; vertical?: boolean }) {
  const t = FILL_FROM + (FILL_TO - FILL_FROM) * (i / (STEPS.length - 1));
  const on = useTransform(p, [t - 0.015, t + 0.01], [0, 1]);
  const isAi = i === AI_STEP;
  // Before the fill starts, only the AI interview step is lit (what other tools cover).
  const aiOnly = useTransform(p, [0.04, 0.14, FILL_FROM], [0, 1, 1]);
  const glow = isAi ? aiOnly : on;
  const textOpacity = useTransform(glow, [0, 1], [0.45, 1]);
  // The grey "covered by other tools" state of the AI step, until the blue fill reaches it.
  const aiGrey = useTransform(p, [0.04, 0.14, FILL_FROM - 0.02, t], [0, 1, 1, 0]);

  return (
    <li className={vertical ? "flex items-center gap-4" : "flex flex-col items-center text-center"}>
      <span className="relative inline-flex size-[26px] items-center justify-center">
        <span className="absolute inset-0 rounded-full border-2 border-line-strong bg-white" />
        <motion.span style={{ opacity: on }} className="absolute inset-0 rounded-full bg-azure shadow-[0_0_0_6px_rgb(37_99_235/0.15)]" />
        {isAi && <motion.span style={{ opacity: aiGrey }} className="absolute inset-0 rounded-full bg-subtle" />}
        <motion.span style={{ opacity: glow }} className="relative text-white">
          <Check className="size-3.5" strokeWidth={3} />
        </motion.span>
      </span>
      <motion.span style={{ opacity: textOpacity }} className={vertical ? "" : "mt-4"}>
        <span className="block text-[14px] font-semibold text-ink">{step.name}</span>
        <span className={`mt-0.5 block text-[12px] text-subtle ${vertical ? "[@media(max-height:739px)]:hidden" : ""}`}>{step.detail}</span>
      </motion.span>
    </li>
  );
}
