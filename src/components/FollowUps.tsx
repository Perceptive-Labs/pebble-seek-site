"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Play } from "lucide-react";
import { CandidatePhoto } from "./ats";
import { PebbleAiIcon } from "./PebbleAiIcon";

/*
 * Mirrors the real interview plan (pebble-seek-AI lib/interviewPlan.mjs): the recruiter's three
 * opening questions; the first is asked as-is, the others get up to two AI follow-ups each:
 * 1) how they did it (execution, method), 2) trade-offs, failures, outcomes.
 */
const THREAD = [
  { who: "you", tag: "Your question · Q2", text: "Tell me about a production incident you owned." },
  { who: "cand", text: "Our order service started double-charging under load after a deploy…", at: "03:12" },
  { who: "ai", tag: "Follow-up 1 · how you did it", text: "How did you trace it to the retry logic so quickly?" },
  { who: "cand", text: "We correlated payment IDs across the logs and found retries without idempotency keys…", at: "04:05" },
  { who: "ai", tag: "Follow-up 2 · trade-offs", text: "Keys add a lookup on every write. What did that cost, and was it worth it?" },
] as const;

const PLAN = [
  { q: "Walk me through a system you designed.", follow: 0 },
  { q: "Tell me about a production incident you owned.", follow: 2 },
  { q: "How would you scale our pipeline 10×?", follow: 2 },
];

const fmt = (s: number) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

/** The candidate's camera while the round is recorded: REC timer, AI interviewer tile, live caption. */
function RecordingTile() {
  const reduce = useReducedMotion();
  const [secs, setSecs] = useState(4 * 60 + 41);
  useEffect(() => {
    if (reduce) return;
    const id = window.setInterval(() => setSecs((v) => v + 1), 1000);
    return () => window.clearInterval(id);
  }, [reduce]);
  return (
    <div className="relative aspect-[16/9] overflow-hidden rounded-xl bg-[#0d1017] sm:aspect-[16/8]">
      <CandidatePhoto who="aarav" className="object-[45%_32%] sm:object-[50%_32%]" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/0 to-black/40" />
      {/* top bar */}
      <div className="absolute inset-x-3 top-3 flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 rounded-md bg-black/55 px-2 py-1 font-mono text-[10.5px] text-white backdrop-blur">
          <span className="size-1.5 animate-pulse rounded-full bg-red-500" />
          REC {fmt(secs)}
        </span>
        <span className="rounded-md bg-black/55 px-2 py-1 font-mono text-[10.5px] text-white/80 backdrop-blur">Question 2 · Follow-up</span>
      </div>
      {/* the AI interviewer, picture-in-picture */}
      <div className="absolute right-3 top-12 flex flex-col items-center gap-1.5 rounded-lg bg-[#07090f]/80 p-2 ring-1 ring-white/10 backdrop-blur sm:w-28 sm:py-2.5">
        <span className="inline-flex size-8 items-center justify-center rounded-full bg-[radial-gradient(circle_at_35%_30%,#93c5fd,#2563eb_55%,#0b2a6b)] shadow-[0_0_18px_rgb(37_99_235/0.6)]">
          <PebbleAiIcon className="size-4 text-white" />
        </span>
        <span className="hidden font-mono text-[9.5px] uppercase tracking-wider text-white/60 sm:block">AI · listening</span>
      </div>
      {/* live caption */}
      <div className="absolute inset-x-3 bottom-3 flex items-center gap-2.5 rounded-lg bg-black/55 px-3 py-2 backdrop-blur">
        <span className="flex h-3.5 shrink-0 items-end gap-0.5">
          {[50, 90, 60, 100, 70, 40].map((h, i) => (
            <span key={i} className="animate-wave w-0.5 origin-bottom rounded-full bg-emerald-400" style={{ height: `${h}%`, animationDelay: `${i * 0.1}s` }} />
          ))}
        </span>
        <span className="truncate text-[12.5px] text-white/85">“…so every retry reused the same key, and the second charge was rejected.”</span>
      </div>
    </div>
  );
}

export function FollowUps() {
  const reduce = useReducedMotion();
  return (
    <div aria-hidden className="grid items-start gap-6 lg:grid-cols-[1.25fr_0.75fr]">
      <div className="relative overflow-hidden rounded-2xl border border-line bg-white p-5 shadow-float sm:p-7">
        <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-brand-50/70 to-transparent" />
        <div className="relative">
          <RecordingTile />
        </div>
        <ul className="relative mt-6 space-y-3.5">
          {THREAD.map((m, i) => (
            <motion.li
              key={i}
              initial={reduce ? false : { opacity: 0, y: 14, filter: "blur(4px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.6, delay: i * 0.45, ease: [0.16, 1, 0.3, 1] }}
              className={m.who === "cand" ? "pl-8 sm:pl-16" : ""}
            >
              {m.who !== "cand" && (
                <p className={`mb-1.5 flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-[0.14em] ${m.who === "ai" ? "text-azure" : "text-subtle"}`}>
                  {m.who === "ai" ? <PebbleAiIcon className="size-3.5" /> : <span className="size-1.5 rounded-full bg-ink" />}
                  {m.tag}
                </p>
              )}
              <p
                className={`rounded-2xl px-4 py-3 text-[15px] leading-relaxed ${
                  m.who === "you"
                    ? "bg-ink text-white"
                    : m.who === "ai"
                      ? "bg-brand-50 text-ink ring-1 ring-brand-100"
                      : "border border-line bg-white text-subtle"
                }`}
              >
                {m.who === "cand" ? <>“{m.text}”</> : m.text}
              </p>
              {"at" in m && (
                <p className="mt-1.5 flex items-center gap-1.5 font-mono text-[10.5px] text-faint">
                  <span className="inline-flex items-center gap-1 rounded-md bg-canvas px-1.5 py-0.5 text-subtle">
                    <Play className="size-2.5 fill-current" /> {m.at}
                  </span>
                  Saved with the recording
                </p>
              )}
            </motion.li>
          ))}
        </ul>
        <p className="relative mt-6 flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-line pt-4 font-mono text-[10.5px] uppercase tracking-[0.12em] text-subtle">
          <span className="flex items-center gap-1.5"><span className="size-1.5 rounded-full bg-red-500" /> Video recorded</span>
          <span>Transcript</span>
          <span>Scored per question</span>
        </p>
      </div>

      <div className="rounded-2xl border border-line bg-white p-5 shadow-card">
        <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-subtle">Interview plan · this round</p>
        <ol className="mt-4 space-y-3">
          {PLAN.map((r, i) => (
            <li key={r.q}>
              <p className="flex gap-2.5 text-[14px] text-ink">
                <span className="font-mono text-[11px] leading-6 text-faint">Q{i + 1}</span>
                {r.q}
              </p>
              <p className="ml-7 mt-1 flex gap-1">
                {Array.from({ length: 2 }).map((_, j) => (
                  <span
                    key={j}
                    className={`h-1.5 w-8 rounded-full ${j < r.follow ? "bg-azure" : "bg-canvas"}`}
                  />
                ))}
                <span className="ml-1.5 text-[11.5px] text-subtle">{r.follow ? `+${r.follow} AI follow-ups` : "asked as written"}</span>
              </p>
            </li>
          ))}
        </ol>
        <p className="mt-5 border-t border-line pt-4 text-[13px] leading-relaxed text-subtle">
          You write where each topic starts. The AI decides how deep to go, from the candidate&apos;s answers and your job description.
        </p>
        <p className="mt-3 font-display text-[22px] italic text-ink">Written live, from their answers. None of them generic.</p>
      </div>
    </div>
  );
}
