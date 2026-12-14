/**
 * Product illustrations built in HTML/CSS (sharp at any size, no image weight).
 * Names and numbers are sample data. Each visual is one labelled image for screen readers.
 */
import type { CSSProperties, ReactNode } from "react";
import {
  BadgeCheck,
  CalendarX,
  FileSpreadsheet,
  FileStack,
  KeyRound,
  Mail,
  Mic,
  Sparkles,
  Video,
  type LucideIcon,
} from "lucide-react";

function Frame({ label, children, className = "" }: { label: string; children: ReactNode; className?: string }) {
  return (
    <div role="img" aria-label={label} className={`rounded-2xl border border-line bg-white p-4 shadow-float sm:p-5 ${className}`}>
      {children}
    </div>
  );
}

function Bar({ value, tone = "brand" }: { value: number; tone?: "brand" | "ok" | "warn" }) {
  const color = tone === "ok" ? "bg-ok" : tone === "warn" ? "bg-warn" : "bg-brand";
  return (
    <div className="h-1.5 w-full rounded-full bg-canvas">
      <div className={`h-full rounded-full ${color}`} style={{ width: `${value}%` }} />
    </div>
  );
}

function Avatar({ initials, tone }: { initials: string; tone: string }) {
  return (
    <span aria-hidden className={`inline-flex size-8 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${tone}`}>
      {initials}
    </span>
  );
}

const CALLOUT_PLACE = {
  // The visual sits inside a py-6 wrapper, so top-6 / bottom-6 is the card's border.
  tl: "top-6 left-6 -translate-y-1/2 sm:left-10",
  tr: "top-6 right-6 -translate-y-1/2 sm:right-10",
  bl: "bottom-6 left-6 translate-y-1/2 sm:left-10",
  br: "bottom-6 right-6 translate-y-1/2 sm:right-10",
};

/** A tag pinned on a visual's border, pointing out one thing in it. */
export function Callout({ icon: Icon, children, place }: { icon: LucideIcon; children: ReactNode; place: keyof typeof CALLOUT_PLACE }) {
  return (
    <span
      aria-hidden
      className={`absolute z-10 inline-flex items-center gap-1.5 rounded-full bg-brand px-3 py-1.5 text-xs font-semibold text-white shadow-[0_8px_20px_-6px_rgb(0_74_173/0.55)] ring-4 ring-white ${CALLOUT_PLACE[place]}`}
    >
      <Icon className="size-3.5" />
      {children}
    </span>
  );
}

/* ---------- Hero ---------- */

const APPLICANTS = [
  { name: "Aarav Mehta", role: "8 yrs · Backend", score: 92, top: true, tone: "bg-brand-100 text-brand-700" },
  { name: "Sanya Kapoor", role: "6 yrs · Platform", score: 88, top: true, tone: "bg-ok-soft text-ok" },
  { name: "Rohan Desai", role: "3 yrs · Full-stack", score: 61, top: false, tone: "bg-warn-soft text-warn" },
  { name: "Meera Joshi", role: "7 yrs · Backend", score: 85, top: true, tone: "bg-brand-50 text-brand" },
  { name: "Ravi Iyer", role: "2 yrs · QA", score: 44, top: false, tone: "bg-canvas text-subtle" },
];

/** Hero story (9s loop): applicants are scored, the best three are shortlisted, an interview result arrives. */
export function HeroVisual() {
  return (
    <div className="relative pb-10 sm:pb-6">
      <Frame label="PebbleSeek scoring 248 applicants, shortlisting the top three and showing an AI interview score of 87 out of 100">
        <div className="flex items-center justify-between gap-3 border-b border-line pb-3">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-wider text-subtle">Senior Backend Engineer</p>
            <p className="font-heading text-sm font-semibold text-ink">248 applicants scored</p>
          </div>
          <span className="inline-flex items-center gap-1 rounded-full bg-brand-50 px-2.5 py-1 text-xs font-semibold text-brand">
            <Sparkles className="size-3" /> AI ranked
          </span>
        </div>
        <ul className="mt-3 space-y-2">
          {APPLICANTS.map((a) => (
            <li
              key={a.name}
              className={`flex items-center gap-3 rounded-xl border border-line bg-white px-3 py-2.5 ${a.top ? "story-top" : "story-dim"}`}
            >
              <Avatar initials={a.name.split(" ").map((w) => w[0]).join("")} tone={a.tone} />
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <p className="min-w-0 flex-1 truncate text-sm font-semibold text-ink">{a.name}</p>
                  {/* Fixed spot just before the score, so every badge lines up. */}
                  {a.top && (
                    <span className="story-badge hidden shrink-0 items-center gap-0.5 rounded-full bg-brand px-1.5 py-0.5 text-[10px] font-semibold text-white sm:inline-flex">
                      <BadgeCheck className="size-3" /> Shortlisted
                    </span>
                  )}
                  <p className="story-num w-7 shrink-0 text-right font-mono text-sm font-semibold text-ink">{a.score}</p>
                </div>
                <div className="mt-1.5 flex items-center gap-3">
                  <p className="w-28 shrink-0 truncate text-xs text-subtle">{a.role}</p>
                  <div className="h-1.5 w-full rounded-full bg-canvas">
                    <div
                      className={`story-bar h-full rounded-full ${a.score >= 80 ? "bg-brand" : "bg-warn"}`}
                      style={{ "--w": `${a.score}%` } as CSSProperties}
                    />
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </Frame>
      {/* The interview result that arrives at the end of the loop. */}
      <div
        aria-hidden
        className="story-card absolute -bottom-2 right-3 flex w-60 items-center gap-3 rounded-2xl border border-line bg-white p-3 shadow-float sm:-right-6"
      >
        <span className="inline-flex size-10 items-center justify-center rounded-xl bg-brand text-white">
          <Video className="size-5" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-[11px] font-medium text-subtle">AI interview · Sanya Kapoor</p>
          <div className="flex items-end gap-2">
            <p className="font-mono text-xl font-bold leading-none text-ink">
              87<span className="text-xs font-medium text-subtle">/100</span>
            </p>
            <span className="mb-0.5 flex h-4 items-end gap-0.5">
              {[0, 1, 2, 3, 4].map((i) => (
                <span
                  key={i}
                  className="animate-wave w-1 origin-bottom rounded-full bg-brand/70"
                  style={{ height: "100%", animationDelay: `${i * 0.12}s` }}
                />
              ))}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- Before / after ---------- */

export function BeforeVisual() {
  const busy = [1, 2, 4, 6, 7, 9, 10, 12, 13, 15, 17, 18, 19, 21, 22, 24];
  return (
    <div role="img" aria-label="Without PebbleSeek: a pile of 248 resumes, 31 calls to schedule and a spreadsheet of guesses instead of scores" className="grid h-64 grid-cols-[1fr_1.15fr] items-center gap-4">
      {/* Resume pile */}
      <div className="relative h-full">
        {[-10, -4, 3].map((deg, i) => (
          <div
            key={deg}
            className="absolute left-1 top-10 h-44 w-[78%] rounded-xl border border-line bg-white p-3 shadow-card"
            style={{ transform: `rotate(${deg}deg) translate(${i * 10}px, ${i * 4}px)` }}
          >
            <div className="h-2 w-2/3 rounded bg-line" />
            <div className="mt-3 space-y-1.5">
              {[90, 70, 80, 60, 75, 50, 85].map((w, j) => (
                <div key={j} className="h-1.5 rounded bg-canvas" style={{ width: `${w}%` }} />
              ))}
            </div>
          </div>
        ))}
        <span className="absolute left-0 top-0 z-10 inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-bad-soft px-2.5 py-1 text-xs font-semibold text-bad">
          <FileStack className="size-3.5" />
          <span>
            248 resumes<span className="hidden sm:inline"> to read</span>
          </span>
        </span>
      </div>
      {/* Calendar + rescheduling */}
      <div className="flex flex-col gap-3">
        <div className="rounded-xl border border-line bg-white p-3 shadow-card">
          <p className="flex items-center gap-1.5 text-xs font-semibold text-ink">
            <CalendarX className="size-3.5 text-bad" /> 31 calls to schedule
          </p>
          <div className="mt-2 grid grid-cols-5 gap-1">
            {["M", "T", "W", "T", "F"].map((d, i) => (
              <span key={i} className="text-center text-[9px] font-medium text-subtle">{d}</span>
            ))}
            {Array.from({ length: 20 }).map((_, i) => (
              <span key={i} className={`h-3 rounded-sm ${busy.includes(i) ? "bg-bad/60" : "bg-canvas"}`} />
            ))}
          </div>
        </div>
        {/* The spreadsheet everyone "ranks" in: no real scores, just guesses. */}
        <div className="overflow-hidden rounded-xl border border-line bg-white shadow-card">
          <p className="flex items-center gap-1.5 border-b border-line bg-canvas px-2.5 py-1.5 text-[11px] font-semibold text-ink">
            <FileSpreadsheet className="size-3.5 shrink-0 text-ok" />
            <span className="truncate">candidates_final_v3.xlsx</span>
          </p>
          <table className="w-full text-[11px]">
            <tbody>
              {[
                ["Aarav M.", "?", "text-subtle"],
                ["Rohan D.", "Maybe", "text-warn"],
                ["Sanya K.", "Call back", "text-bad"],
                ["Ravi I.", "", ""],
              ].map(([n, v, tone]) => (
                <tr key={n} className="border-b border-line last:border-0">
                  <td className="w-1/2 border-r border-line px-2.5 py-1 text-body">{n}</td>
                  <td className={`px-2.5 py-1 font-semibold ${tone}`}>{v || "\u00a0"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export function AfterVisual() {
  const top = [
    { n: "Aarav Mehta", s: 92 },
    { n: "Sanya Kapoor", s: 88 },
    { n: "Meera Joshi", s: 85 },
  ];
  return (
    <div role="img" aria-label="With PebbleSeek: a shortlist of three candidates, already interviewed and scored" className="flex h-64 flex-col justify-center">
      <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-ok-soft px-2.5 py-1 text-xs font-semibold text-ok">
        <BadgeCheck className="size-3.5" /> Shortlist ready
      </span>
      <ul className="mt-3 space-y-2">
        {top.map((t, i) => (
          <li key={t.n} className="flex items-center gap-3 rounded-xl border border-brand/30 bg-white px-3 py-2.5 shadow-card">
            <span className="inline-flex size-7 items-center justify-center rounded-full bg-brand text-xs font-semibold text-white">{i + 1}</span>
            <span className="flex-1 text-sm font-semibold text-ink">{t.n}</span>
            <span className="inline-flex items-center gap-1 text-xs text-subtle">
              <Video className="size-3.5" /> Interviewed
            </span>
            <span className="font-mono text-sm font-bold text-brand">{t.s}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ---------- Feature visuals ---------- */

/** Screening: the job's skills scorecard and how one resume matched it. */
export function ScorecardVisual() {
  const groups = [
    { name: "Distributed systems", weight: "35%", match: 90, skills: ["Kafka", "gRPC", "Event sourcing"] },
    { name: "Python & APIs", weight: "30%", match: 95, skills: ["FastAPI", "PostgreSQL", "Async IO"] },
    { name: "Cloud & DevOps", weight: "20%", match: 70, skills: ["Docker", "GCP", "CI/CD"] },
    { name: "Nice to have", weight: "15%", match: 40, skills: ["Rust", "Terraform"] },
  ];
  return (
    <Frame label="A skills scorecard generated from a job description, with match levels for one candidate">
      <div className="flex items-center justify-between border-b border-line pb-3">
        <p className="font-heading text-sm font-semibold text-ink">Skills scorecard</p>
        <span className="text-sm font-semibold text-brand">
          Match <span className="font-mono font-bold">88</span>
        </span>
      </div>
      <ul className="mt-3 space-y-3.5">
        {groups.map((g) => (
          <li key={g.name}>
            <div className="flex items-baseline justify-between text-sm">
              <span className="font-medium text-ink">{g.name}</span>
              <span className="text-xs text-subtle">weight {g.weight}</span>
            </div>
            <div className="mt-1.5">
              <Bar value={g.match} tone={g.match >= 80 ? "ok" : g.match >= 60 ? "brand" : "warn"} />
            </div>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {g.skills.map((s) => (
                <span key={s} className="rounded-md border border-line bg-canvas px-2 py-0.5 text-[11px] text-body">
                  {s}
                </span>
              ))}
            </div>
          </li>
        ))}
      </ul>
    </Frame>
  );
}

/** Hiring rounds: your own stages, each with its type and email template. */
export function RoundsVisual() {
  const rounds = [
    { name: "Received", meta: "Confirmation email", dot: "bg-subtle", count: 248 },
    { name: "AI interview", meta: "Behavioral + technical", dot: "bg-brand", count: 64 },
    { name: "Coding round", meta: "Technical", dot: "bg-ok", count: 21 },
    { name: "Team interview", meta: "General", dot: "bg-amber-600", count: 8 },
    { name: "Accepted", meta: "Offer email", dot: "bg-ok", count: 2 },
  ];
  return (
    <Frame label="A custom hiring pipeline with five rounds and the number of candidates in each">
      <p className="border-b border-line pb-3 font-heading text-sm font-semibold text-ink">Hiring rounds · Backend Engineer</p>
      <ol className="mt-3 space-y-2">
        {rounds.map((r, i) => (
          <li key={r.name} className="flex items-center gap-3 rounded-xl border border-line px-3 py-2.5">
            <span className="w-4 text-xs font-semibold text-subtle">{i + 1}</span>
            <span aria-hidden className={`size-2.5 rounded-full ${r.dot}`} />
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-ink">{r.name}</p>
              <p className="text-xs text-subtle">{r.meta}</p>
            </div>
            <span className="rounded-full bg-canvas px-2.5 py-0.5 font-mono text-xs font-bold text-ink">{r.count}</span>
          </li>
        ))}
      </ol>
    </Frame>
  );
}

/** AI interview: the question, the transcribed answer, an AI follow-up and the scores. */
export function InterviewVisual() {
  return (
    <Frame label="An AI video interview showing a question, the candidate's transcribed answer, an AI follow-up question and scores">
      <div className="flex items-center gap-3 border-b border-line pb-3">
        <div className="relative flex h-14 w-20 items-center justify-center overflow-hidden rounded-lg bg-gradient-to-br from-brand-700 to-brand">
          <span className="size-6 rounded-full bg-white/80" />
          <span className="absolute bottom-1 left-1 flex items-center gap-1 rounded bg-black/40 px-1 text-[9px] font-semibold text-white">
            <span className="size-1.5 rounded-full bg-bad" /> REC
          </span>
        </div>
        <div>
          <p className="font-heading text-sm font-semibold text-ink">Sanya Kapoor · AI interview</p>
          <p className="text-xs text-subtle">Question 3 of 6</p>
        </div>
      </div>
      <div className="mt-3 space-y-2.5 text-sm">
        <p className="rounded-xl rounded-tl-sm bg-brand-50 px-3 py-2 text-ink">Tell me about scaling a service under heavy load.</p>
        <p className="ml-6 rounded-xl rounded-tr-sm border border-line px-3 py-2 text-body">
          “We moved orders to a queue with idempotent consumers…”
        </p>
        <p className="rounded-xl rounded-tl-sm bg-brand-50 px-3 py-2 text-ink">How did you stop messages being processed twice?</p>
      </div>
      <div className="mt-3 grid grid-cols-3 gap-2 border-t border-line pt-3 text-center">
        {[
          ["Communication", "8.5"],
          ["Technical", "9.0"],
          ["Overall", "87"],
        ].map(([k, v]) => (
          <div key={k} className="rounded-lg bg-canvas py-2">
            <p className="font-mono text-base font-bold text-ink">{v}</p>
            <p className="text-[10px] text-subtle">{k}</p>
          </div>
        ))}
      </div>
    </Frame>
  );
}

/** Coding round: an editor with test results. */
export function CodingVisual() {
  return (
    <Frame label="A coding assessment with the candidate's code and passing test cases">
      <div className="flex items-center justify-between border-b border-line pb-3">
        <p className="font-heading text-sm font-semibold text-ink">Rate limiter · Python</p>
        <span className="rounded-full bg-ok-soft px-2.5 py-0.5 text-xs font-semibold text-ok">5 / 6 passed</span>
      </div>
      <pre className="mt-3 overflow-hidden rounded-xl bg-night p-3 font-mono text-[11.5px] leading-relaxed text-white/80">
        <code>
          <span className="text-amber">def</span> <span className="text-sky-300">allow</span>(self, key, now):{"\n"}
          {"    "}window = self.hits[key]{"\n"}
          {"    "}<span className="text-amber">while</span> window <span className="text-amber">and</span> now - window[0] {">"} self.period:{"\n"}
          {"        "}window.popleft(){"\n"}
          {"    "}<span className="text-amber">return</span> len(window) {"<"} self.limit
        </code>
      </pre>
      <ul className="mt-3 grid grid-cols-2 gap-1.5 text-xs">
        {["Allows first request", "Blocks over limit", "Window slides", "Keys are isolated", "Burst at boundary", "Large inputs"].map((t, i) => (
          <li key={t} className="flex items-center gap-1.5 text-body">
            <span aria-hidden className={`size-1.5 rounded-full ${i === 4 ? "bg-bad" : "bg-ok"}`} />
            {t}
          </li>
        ))}
      </ul>
    </Frame>
  );
}

/* ---------- Candidate flow ---------- */

const FLOW: { icon: LucideIcon; label: string; screen: ReactNode }[] = [
  {
    icon: Mail,
    label: "Invite email",
    screen: (
      <div className="w-full text-left">
        <p className="text-[10px] text-subtle">From PebbleSeek</p>
        <p className="mt-0.5 text-xs font-semibold text-ink">Your interview for Backend Engineer</p>
        <p className="mt-1 text-[11px] leading-snug text-body">Hi Sanya, take your AI interview whenever you&apos;re ready.</p>
        <span className="mt-2 inline-flex rounded-full bg-brand px-3 py-1 text-[11px] font-semibold text-white">Start interview</span>
      </div>
    ),
  },
  {
    icon: KeyRound,
    label: "Verify with a code",
    screen: (
      <div className="text-center">
        <p className="text-[11px] font-medium text-body">Enter the code we emailed</p>
        <div className="mt-2 flex justify-center gap-1 sm:gap-1.5">
          {["4", "8", "1", "7", "", ""].map((d, i) => (
            <span
              key={i}
              className={`inline-flex h-7 w-5 items-center justify-center rounded-md border font-mono text-xs font-bold text-ink sm:h-8 sm:w-6 sm:text-sm ${i === 4 ? "border-brand" : "border-line"}`}
            >
              {d}
            </span>
          ))}
        </div>
      </div>
    ),
  },
  {
    icon: Mic,
    label: "Mic & camera check",
    screen: (
      <div className="w-full space-y-2 text-left">
        <div className="flex items-center justify-between gap-2">
          <span className="flex items-center gap-1.5 text-[11px] font-medium text-ink">
            <Mic className="size-3.5 text-subtle" /> Microphone
          </span>
          <span className="flex h-4 items-end gap-0.5">
            {[40, 75, 100, 60, 85].map((h, i) => (
              <span key={i} className="animate-wave w-1 origin-bottom rounded-full bg-ok" style={{ height: `${h}%`, animationDelay: `${i * 0.1}s` }} />
            ))}
          </span>
        </div>
        <div className="flex items-center justify-between gap-2">
          <span className="flex items-center gap-1.5 text-[11px] font-medium text-ink">
            <Video className="size-3.5 text-subtle" /> Camera
          </span>
          <span className="rounded-full bg-ok-soft px-2 py-0.5 text-[10px] font-semibold text-ok">Ready</span>
        </div>
        <span className="flex w-full justify-center rounded-full bg-brand py-1 text-[11px] font-semibold text-white">Continue</span>
      </div>
    ),
  },
  {
    icon: Video,
    label: "Answer on camera",
    screen: (
      <div className="w-full">
        <div className="relative flex h-14 w-full items-center justify-center rounded-lg bg-gradient-to-br from-brand-700 to-brand">
          <span className="size-6 rounded-full bg-white/80" />
          <span className="absolute left-1.5 top-1.5 flex items-center gap-1 rounded bg-black/40 px-1 text-[9px] font-semibold text-white">
            <span className="size-1.5 rounded-full bg-bad" /> REC
          </span>
          <span className="absolute bottom-1.5 right-1.5 rounded bg-black/40 px-1 text-[9px] font-semibold text-white">01:42</span>
        </div>
        <p className="mt-2 text-[11px] font-medium text-ink">Q2 · Tell me about a project you led.</p>
      </div>
    ),
  },
];

/** The candidate's side: four quick screens, no app and no scheduling. */
export function CandidateFlow() {
  return (
    <ol className="grid grid-cols-2 gap-4 md:grid-cols-4">
      {FLOW.map((step, i) => {
        const Icon = step.icon;
        return (
          <li key={step.label} className="pipe-step" style={{ "--i": i } as CSSProperties}>
            <div aria-hidden className="flex h-40 flex-col items-center justify-center rounded-2xl border border-line bg-white p-3 shadow-card sm:h-36 sm:p-4">
              {step.screen}
            </div>
            <p className="mt-3 flex items-center justify-center gap-2 text-sm font-semibold text-ink">
              <Icon className="size-4 text-brand" />
              {step.label}
            </p>
          </li>
        );
      })}
    </ol>
  );
}

/* ---------- Integrity band (dark) ---------- */

export function ProctoringVisual() {
  const rows = [
    { k: "Email verified", v: "Yes", ok: true },
    { k: "Device", v: "Locked", ok: true },
    { k: "Fullscreen kept", v: "Yes", ok: true },
    { k: "Tab switches", v: "1", ok: false },
    { k: "Mic / camera off", v: "0", ok: true },
  ];
  return (
    <div
      role="img"
      aria-label="Proctoring summary for an interview: email verified, device locked, fullscreen kept, one tab switch, camera stayed on"
      className="rounded-2xl border border-night-line bg-night-raised p-5 shadow-[0_24px_60px_-20px_rgb(0_0_0/0.6)]"
    >
      <div className="flex items-center justify-between border-b border-night-line pb-3">
        <p className="font-heading text-sm font-semibold text-white">Interview integrity</p>
        <span className="flex items-center gap-2 text-xs text-white/60">
          <span className="size-2 animate-pulse-ring rounded-full bg-emerald-400" /> Live
        </span>
      </div>
      <ul className="mt-2 divide-y divide-night-line">
        {rows.map((r) => (
          <li key={r.k} className="flex items-center justify-between gap-4 py-3 text-sm">
            <span className="text-white/75">{r.k}</span>
            <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${r.ok ? "bg-white/10 text-white" : "bg-red-400/15 text-red-300"}`}>{r.v}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
