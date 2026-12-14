/**
 * Product illustrations built in HTML/CSS (sharp at any size, no image weight).
 * Names and numbers are sample data. Each visual is one labelled image for screen readers.
 */

function Frame({ label, children, className = "" }: { label: string; children: React.ReactNode; className?: string }) {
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

const APPLICANTS = [
  { name: "Aarav Mehta", role: "8 yrs · Backend", score: 92, top: true, tone: "bg-brand-100 text-brand-700" },
  { name: "Sara Khan", role: "6 yrs · Platform", score: 88, top: true, tone: "bg-ok-soft text-ok" },
  { name: "Leo Fernandes", role: "3 yrs · Full-stack", score: 61, top: false, tone: "bg-warn-soft text-warn" },
  { name: "Mia Chen", role: "7 yrs · Backend", score: 85, top: true, tone: "bg-brand-50 text-brand" },
  { name: "Ravi Iyer", role: "2 yrs · QA", score: 44, top: false, tone: "bg-canvas text-subtle" },
];

/** Hero: applicants are scored against the job, and the strongest become the shortlist. */
export function HeroVisual() {
  return (
    <Frame label="PebbleSeek scoring applicants for a Senior Backend Engineer role and highlighting a shortlist of three">
      <div className="flex items-center justify-between gap-3 border-b border-line pb-3">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-wider text-subtle">Senior Backend Engineer</p>
          <p className="font-heading text-sm font-semibold text-ink">248 applicants scored</p>
        </div>
        <span className="rounded-full bg-brand-50 px-2.5 py-1 text-xs font-semibold text-brand">Shortlist · 3</span>
      </div>
      <ul className="mt-3 space-y-2">
        {APPLICANTS.map((a, i) => (
          <li
            key={a.name}
            className={`flex items-center gap-3 rounded-xl border border-line bg-white px-3 py-2.5 ${
              a.top ? "animate-shortlist" : "animate-dim"
            }`}
            style={{ animationDelay: `${i * 0.15}s` }}
          >
            <Avatar initials={a.name.split(" ").map((w) => w[0]).join("")} tone={a.tone} />
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <p className="truncate text-sm font-semibold text-ink">{a.name}</p>
                <p className="font-heading text-sm font-semibold text-ink">{a.score}</p>
              </div>
              <div className="mt-1.5 flex items-center gap-3">
                <p className="w-28 shrink-0 truncate text-xs text-subtle">{a.role}</p>
                <Bar value={a.score} tone={a.score >= 80 ? "brand" : a.score >= 55 ? "warn" : "warn"} />
              </div>
            </div>
          </li>
        ))}
      </ul>
    </Frame>
  );
}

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
        <span className="text-xs text-subtle">Generated from your job description</span>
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
            <span className="rounded-full bg-canvas px-2.5 py-0.5 text-xs font-semibold text-ink">{r.count}</span>
          </li>
        ))}
      </ol>
    </Frame>
  );
}

/** AI interview: the question, the transcribed answer, an AI follow-up and the per-question score. */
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
          <p className="font-heading text-sm font-semibold text-ink">Sara Khan · AI interview</p>
          <p className="text-xs text-subtle">Question 3 of 6 · Recording</p>
        </div>
      </div>
      <div className="mt-3 space-y-2.5 text-sm">
        <p className="rounded-xl rounded-tl-sm bg-brand-50 px-3 py-2 text-ink">
          Tell me about a time you had to scale a service under heavy load.
        </p>
        <p className="ml-6 rounded-xl rounded-tr-sm border border-line px-3 py-2 text-body">
          “We moved order processing to a queue and added idempotent consumers, which cut p99 latency by half…”
        </p>
        <p className="rounded-xl rounded-tl-sm bg-brand-50 px-3 py-2 text-ink">
          <span className="mr-1 text-[10px] font-semibold uppercase tracking-wider text-brand">Follow-up</span>
          How did you keep messages from being processed twice?
        </p>
      </div>
      <div className="mt-3 grid grid-cols-3 gap-2 border-t border-line pt-3 text-center">
        {[
          ["Communication", "8.5"],
          ["Technical", "9.0"],
          ["Overall", "87"],
        ].map(([k, v]) => (
          <div key={k} className="rounded-lg bg-canvas py-2">
            <p className="font-heading text-base font-semibold text-ink">{v}</p>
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
        <span className="rounded-full bg-ok-soft px-2.5 py-0.5 text-xs font-semibold text-ok">5 / 6 tests passed</span>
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

/** Integrity band (dark): proctoring signals recorded during the interview. */
export function ProctoringVisual() {
  const rows = [
    { k: "Email verified with a one-time code", v: "Verified", ok: true },
    { k: "Single device for the session", v: "Locked", ok: true },
    { k: "Fullscreen kept", v: "Yes", ok: true },
    { k: "Tab switches", v: "1", ok: false },
    { k: "Mic / camera turned off", v: "0", ok: true },
  ];
  return (
    <div
      role="img"
      aria-label="Proctoring summary for an interview: email verified, one device, fullscreen kept, one tab switch, camera stayed on"
      className="rounded-2xl border border-night-line bg-night-raised p-5 shadow-[0_24px_60px_-20px_rgb(0_0_0/0.6)]"
    >
      <div className="flex items-center justify-between border-b border-night-line pb-3">
        <p className="font-heading text-sm font-semibold text-white">Interview integrity</p>
        <span className="flex items-center gap-2 text-xs text-white/60">
          <span className="size-2 animate-pulse-ring rounded-full bg-amber" /> Live session
        </span>
      </div>
      <ul className="mt-2 divide-y divide-night-line">
        {rows.map((r) => (
          <li key={r.k} className="flex items-center justify-between gap-4 py-3 text-sm">
            <span className="text-white/75">{r.k}</span>
            <span
              className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                r.ok ? "bg-white/10 text-white" : "bg-amber/15 text-amber"
              }`}
            >
              {r.v}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
