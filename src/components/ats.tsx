/**
 * Recruiter-side product screens: a refined take on the pebble-seek-FE ATS (same flow, same
 * round types and colours). Sample data only. Screens are decorative (aria-hidden); the text
 * around them carries the meaning.
 */
import { assetPath } from "@/lib/site";
import type { ReactNode } from "react";
import {
  BadgeCheck,
  Briefcase,
  ChevronDown,
  CircleAlert,
  Clock3,
  FileText,
  LayoutGrid,
  Mail,
  MonitorPlay,
  Play,
  Search,
  Settings,
  Users,
  Video,
} from "lucide-react";
import { PebbleAiIcon } from "./PebbleAiIcon";
import { Avatar, RoundChip } from "./ui";

/* ---------------- shell ---------------- */

const NAV_ITEMS = [
  { icon: Briefcase, label: "Jobs", key: "jobs" },
  { icon: Users, label: "Candidates", key: "candidates" },
  { icon: Video, label: "Interviews", key: "interviews" },
  { icon: MonitorPlay, label: "Mock interviews", key: "mock" },
  { icon: LayoutGrid, label: "Hiring rounds", key: "rounds" },
  { icon: Settings, label: "Settings", key: "settings" },
] as const;

type NavKey = (typeof NAV_ITEMS)[number]["key"];

export function AtsShell({ active, crumb, title, actions, children }: { active: NavKey; crumb: string; title: string; actions?: ReactNode; children: ReactNode }) {
  return (
    <div aria-hidden className="flex bg-white text-[13px] text-body">
      <aside className="flex w-[188px] shrink-0 flex-col border-r border-line bg-[#fbfbfc] px-3 py-4">
        <div className="flex items-center gap-2 px-2">
          {/* eslint-disable-next-line @next/next/no-img-element -- static export */}
          <img src={assetPath("/brand/mark-light.png")} alt="" width={20} height={20} className="size-5" />
          <span className="text-[13px] font-semibold text-ink">PebbleSeek</span>
        </div>
        <button className="mt-4 flex items-center justify-between rounded-lg border border-line bg-white px-2.5 py-1.5 text-left text-[12px]">
          <span>
            <span className="block text-[10px] text-faint">Department</span>
            <span className="font-medium text-ink">Engineering</span>
          </span>
          <ChevronDown className="size-3.5 text-faint" />
        </button>
        <nav className="mt-4 space-y-0.5">
          {NAV_ITEMS.map(({ icon: Icon, label, key }) => (
            <span
              key={key}
              className={`flex items-center gap-2.5 rounded-lg px-2.5 py-1.5 ${
                key === active ? "bg-white font-medium text-ink shadow-[0_0_0_1px_var(--color-line),0_1px_2px_rgb(0_0_0/0.04)]" : "text-subtle"
              }`}
            >
              <Icon className={`size-4 ${key === active ? "text-brand" : ""}`} />
              {label}
            </span>
          ))}
        </nav>
        <div className="mt-auto flex items-center gap-2 rounded-lg px-2 pt-6">
          <Avatar name="Neha Kulkarni" tone="brand" size="sm" />
          <span className="text-[11.5px]">
            <span className="block font-medium text-ink">Neha Kulkarni</span>
            <span className="text-faint">Talent lead</span>
          </span>
        </div>
      </aside>
      <div className="min-w-0 flex-1">
        <header className="flex h-14 items-center justify-between gap-4 border-b border-line px-6">
          <div className="min-w-0">
            <p className="text-[11px] text-faint">{crumb}</p>
            <p className="truncate text-[14px] font-semibold text-ink">{title}</p>
          </div>
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-44 items-center gap-2 rounded-lg border border-line px-2.5 text-[12px] text-faint">
              <Search className="size-3.5" /> Search candidates
            </span>
            {actions}
          </div>
        </header>
        <div className="p-6">{children}</div>
      </div>
    </div>
  );
}

function Btn({ children, primary = false }: { children: ReactNode; primary?: boolean }) {
  return (
    <span
      className={`inline-flex h-8 items-center gap-1.5 rounded-lg px-3 text-[12px] font-medium ${
        primary ? "bg-ink text-white" : "border border-line bg-white text-ink"
      }`}
    >
      {children}
    </span>
  );
}

function Tabs({ items, active }: { items: [string, number][]; active: number }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {items.map(([label, n], i) => (
        <span
          key={label}
          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[12px] font-medium ${
            i === active ? "bg-ink text-white" : "border border-line bg-white text-body"
          }`}
        >
          {label}
          <span className={`font-mono text-[10.5px] ${i === active ? "text-white/60" : "text-faint"}`}>{n}</span>
        </span>
      ))}
    </div>
  );
}

function ScoreBar({ value }: { value: number }) {
  const tone = value >= 80 ? "bg-brand" : value >= 60 ? "bg-azure/60" : "bg-line-strong";
  return (
    <span className="flex items-center gap-2">
      <span className="w-7 text-right font-mono text-[12px] font-medium text-ink">{value}</span>
      <span className="h-1 w-16 rounded-full bg-canvas">
        <span className={`block h-full rounded-full ${tone}`} style={{ width: `${value}%` }} />
      </span>
    </span>
  );
}

/* ---------------- 1. Scorecard from the job description ---------------- */

export function ScorecardScreen() {
  const groups = [
    { name: "Distributed systems", weight: 35, level: "Mandatory", skills: ["Kafka", "gRPC", "Event sourcing"] },
    { name: "Python & APIs", weight: 30, level: "Mandatory", skills: ["FastAPI", "PostgreSQL", "Async IO"] },
    { name: "Cloud & DevOps", weight: 20, level: "Core", skills: ["Docker", "GCP", "CI/CD"] },
    { name: "Nice to have", weight: 15, level: "Bonus", skills: ["Rust", "Terraform"] },
  ];
  return (
    <AtsShell active="jobs" crumb="Jobs / New job" title="Senior Backend Engineer" actions={<Btn primary>Publish job</Btn>}>
      <div className="grid grid-cols-[1fr_1.15fr] gap-5">
        <div className="rounded-xl border border-line p-4">
          <p className="text-[11px] font-medium uppercase tracking-wider text-faint">Job description</p>
          <div className="mt-3 space-y-2 text-[12.5px] leading-relaxed text-body">
            <p>
              You&apos;ll own our order pipeline: <mark className="rounded bg-brand-50 px-0.5 text-brand">event-driven services in Python</mark>{" "}
              that process millions of events a day.
            </p>
            <p>
              Strong experience with <mark className="rounded bg-brand-50 px-0.5 text-brand">Kafka</mark> and{" "}
              <mark className="rounded bg-brand-50 px-0.5 text-brand">PostgreSQL</mark>, and running services on{" "}
              <mark className="rounded bg-brand-50 px-0.5 text-brand">GCP</mark>.
            </p>
            <p className="text-faint">Bonus: Rust, Terraform, mentoring engineers…</p>
          </div>
        </div>
        <div className="rounded-xl border border-line">
          <div className="flex items-center justify-between border-b border-line px-4 py-3">
            <p className="flex items-center gap-2 font-semibold text-ink">
              <PebbleAiIcon className="size-4 text-brand" /> Skills scorecard
            </p>
            <span className="rounded-full bg-brand-50 px-2 py-0.5 text-[10.5px] font-medium text-brand">Generated from the JD</span>
          </div>
          <ul className="divide-y divide-line">
            {groups.map((g) => (
              <li key={g.name} className="px-4 py-3">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-medium text-ink">{g.name}</span>
                  <span className="flex items-center gap-2">
                    <span
                      className={`rounded px-1.5 py-0.5 text-[10px] font-medium ${
                        g.level === "Bonus" ? "bg-canvas text-subtle" : g.level === "Core" ? "bg-r-technical-soft text-r-technical" : "bg-brand-50 text-brand"
                      }`}
                    >
                      {g.level}
                    </span>
                    <span className="font-mono text-[12px] text-ink">{g.weight}%</span>
                  </span>
                </div>
                <div className="mt-2 h-1 rounded-full bg-canvas">
                  <div className="h-full rounded-full bg-ink/80" style={{ width: `${g.weight * 2.4}%` }} />
                </div>
                <div className="mt-2 flex flex-wrap gap-1">
                  {g.skills.map((s) => (
                    <span key={s} className="rounded-md border border-line px-1.5 py-0.5 text-[10.5px] text-body">
                      {s}
                    </span>
                  ))}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </AtsShell>
  );
}

/* ---------------- 2. Hiring rounds ---------------- */

export function RoundsScreen() {
  const rounds: { name: string; type: "received" | "mixed" | "technical" | "general" | "accept" | "reject"; label: string; email: string; open?: boolean }[] = [
    { name: "Received", type: "received", label: "System", email: "Application received" },
    { name: "AI screening interview", type: "mixed", label: "Behavioral + technical", email: "Invite · AI interview", open: true },
    { name: "Coding round", type: "technical", label: "Technical", email: "Invite · Coding round" },
    { name: "Team interview", type: "general", label: "General", email: "Invite · Team interview" },
    { name: "Accepted", type: "accept", label: "System", email: "Offer" },
    { name: "Rejected", type: "reject", label: "System", email: "Rejection · scheduled" },
  ];
  return (
    <AtsShell active="rounds" crumb="Engineering / Senior Backend Engineer" title="Hiring rounds" actions={<Btn primary>Save rounds</Btn>}>
      <ol className="space-y-2">
        {rounds.map((r, i) => (
          <li key={r.name} className={`rounded-xl border ${r.open ? "border-ink/15 shadow-card" : "border-line"}`}>
            <div className="flex items-center gap-3 px-4 py-2.5">
              <span className="w-4 font-mono text-[11px] text-faint">{i + 1}</span>
              <span className="flex-1 font-medium text-ink">{r.name}</span>
              <RoundChip type={r.type}>{r.label}</RoundChip>
              <span className="flex w-52 items-center gap-1.5 truncate rounded-md border border-line px-2 py-1 text-[11.5px] text-subtle">
                <Mail className="size-3.5 shrink-0" />
                <span className="truncate">{r.email}</span>
              </span>
            </div>
            {r.open && (
              <div className="border-t border-line px-4 pb-3.5 pt-3">
                <div className="flex items-center justify-between">
                  <p className="text-[11px] font-medium uppercase tracking-wider text-faint">Your opening questions</p>
                  <span className="flex items-center gap-1.5 text-[11px] text-subtle">
                    <Clock3 className="size-3.5" /> Invite expires after 5 days
                  </span>
                </div>
                <ol className="mt-2 space-y-1.5">
                  {[
                    "Walk me through a backend system you designed end to end.",
                    "Tell me about a production incident you owned. What happened?",
                    "How would you scale our order pipeline to 10× the traffic?",
                  ].map((q, j) => (
                    <li key={q} className="flex items-center gap-2.5 rounded-lg bg-canvas px-3 py-2 text-[12.5px] text-ink">
                      <span className="font-mono text-[10.5px] text-faint">Q{j + 1}</span>
                      {q}
                    </li>
                  ))}
                </ol>
                <p className="mt-2.5 flex items-center gap-1.5 text-[11.5px] text-brand">
                  <PebbleAiIcon className="size-3.5" /> The AI adds follow-ups to each answer, based on this job.
                </p>
              </div>
            )}
          </li>
        ))}
      </ol>
    </AtsShell>
  );
}

/* ---------------- 3. Ranked applicants ---------------- */

const APPLICANTS = [
  { name: "Aarav Mehta", tone: "brand", role: "8 yrs · Backend", score: 92, skills: ["Kafka", "FastAPI"], stage: ["AI interview", "mixed"], email: "Invite sent" },
  { name: "Sanya Kapoor", tone: "teal", role: "6 yrs · Platform", score: 88, skills: ["gRPC", "GCP"], stage: ["AI interview", "mixed"], email: "Opened" },
  { name: "Meera Joshi", tone: "violet", role: "7 yrs · Backend", score: 85, skills: ["PostgreSQL", "Kafka"], stage: ["Coding round", "technical"], email: "Invite sent" },
  { name: "Kabir Malhotra", tone: "pink", role: "5 yrs · Backend", score: 79, skills: ["FastAPI"], stage: ["Received", "received"], email: "" },
  { name: "Rohan Desai", tone: "amber", role: "3 yrs · Full-stack", score: 61, skills: ["Docker"], stage: ["Received", "received"], email: "" },
  { name: "Ishita Rao", tone: "grey", role: "2 yrs · QA", score: 44, skills: [], stage: ["Rejected", "reject"], email: "Rejection scheduled" },
] as const;

export function ApplicantsScreen() {
  return (
    <AtsShell
      active="candidates"
      crumb="Engineering / Senior Backend Engineer"
      title="Candidates"
      actions={
        <Btn primary>
          <PebbleAiIcon className="size-3.5" /> Score all
        </Btn>
      }
    >
      <Tabs items={[["All", 248], ["Received", 151], ["AI interview", 64], ["Coding round", 21], ["Team interview", 8], ["Accepted", 2]]} active={0} />
      <div className="mt-4 overflow-hidden rounded-xl border border-line">
        <div className="grid grid-cols-[1.5fr_1fr_1.05fr_0.95fr_1.1fr] gap-3 border-b border-line bg-[#fbfbfc] px-4 py-2 text-[10.5px] font-medium uppercase tracking-wider text-faint">
          <span>Candidate</span>
          <span>Resume match</span>
          <span>Matched skills</span>
          <span>Round</span>
          <span>Email</span>
        </div>
        {APPLICANTS.map((a, i) => (
          <div
            key={a.name}
            className={`grid grid-cols-[1.5fr_1fr_1.05fr_0.95fr_1.1fr] items-center gap-3 border-b border-line px-4 py-2.5 last:border-0 ${i < 3 ? "" : "opacity-80"}`}
          >
            <span className="flex items-center gap-2.5">
              <span className={`size-3.5 rounded border ${i < 3 ? "border-ink bg-ink" : "border-line-strong"}`}>
                {i < 3 && (
                  <svg viewBox="0 0 12 12" className="size-3.5 text-white" fill="none">
                    <path d="m3 6.2 2 2 4-4.4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </span>
              <Avatar name={a.name} tone={a.tone} />
              <span className="min-w-0">
                <span className="block truncate font-medium text-ink">{a.name}</span>
                <span className="text-[11px] text-faint">{a.role}</span>
              </span>
            </span>
            <ScoreBar value={a.score} />
            <span className="flex flex-wrap gap-1">
              {a.skills.map((s) => (
                <span key={s} className="rounded border border-line px-1.5 py-px text-[10.5px]">
                  {s}
                </span>
              ))}
            </span>
            <span>
              <RoundChip type={a.stage[1]}>{a.stage[0]}</RoundChip>
            </span>
            <span className="text-[11.5px] text-subtle">
              {a.email && (
                <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                  <span className={`size-1.5 shrink-0 rounded-full ${a.email === "Opened" ? "bg-ok" : a.email.startsWith("Rejection") ? "bg-bad" : "bg-azure"}`} />
                  {a.email}
                </span>
              )}
            </span>
          </div>
        ))}
      </div>
      <div className="mx-auto mt-4 flex w-fit items-center gap-3 rounded-xl bg-ink px-4 py-2 text-[12px] text-white shadow-float">
        <span className="font-mono">3 selected</span>
        <span className="h-4 w-px bg-white/20" />
        <span className="font-medium">Move to AI screening interview →</span>
      </div>
    </AtsShell>
  );
}

/* ---------------- 4. Track every round ---------------- */

const INTERVIEWS = [
  { name: "Aarav Mehta", tone: "brand", started: "Today, 10:02", dur: "24 min", score: 87, flag: false, status: "Awaiting decision" },
  { name: "Sanya Kapoor", tone: "teal", started: "Today, 09:15", dur: "27 min", score: 84, flag: false, status: "Awaiting decision" },
  { name: "Meera Joshi", tone: "violet", started: "Yesterday", dur: "22 min", score: 81, flag: true, status: "Moved on" },
  { name: "Kabir Malhotra", tone: "pink", started: "—", dur: "—", score: null, flag: false, status: "Not started" },
  { name: "Arjun Nair", tone: "amber", started: "Yesterday", dur: "19 min", score: null, flag: false, status: "Scoring…" },
] as const;

export function InterviewsScreen({ heroRow = false }: { heroRow?: boolean }) {
  const cards: [string, number, string?][] = [
    ["Completed", 41],
    ["Not completed", 23],
    ["Scored", 38],
    ["Unscored", 3],
    ["Awaiting decision", 12, "brand"],
    ["Proctoring flagged", 4, "warn"],
  ];
  return (
    <AtsShell
      active="interviews"
      crumb="Engineering / Senior Backend Engineer"
      title="Interviews"
      actions={
        <Btn>
          <Mail className="size-3.5" /> Send invites
        </Btn>
      }
    >
      <Tabs items={[["AI screening interview", 64], ["Coding round", 21], ["Team interview", 8]]} active={0} />
      <div className="mt-4 grid grid-cols-6 gap-2">
        {cards.map(([label, n, tone]) => (
          <div key={label} className="rounded-xl border border-line px-3 py-2.5">
            <p className="truncate text-[10.5px] text-subtle">{label}</p>
            <p className={`mt-1 font-mono text-[20px] font-medium ${tone === "brand" ? "text-brand" : tone === "warn" ? "text-warn" : "text-ink"}`}>{n}</p>
          </div>
        ))}
      </div>
      <div className="mt-4 overflow-hidden rounded-xl border border-line">
        <div className="grid grid-cols-[1.55fr_0.9fr_0.65fr_0.85fr_0.65fr_1.15fr] gap-3 border-b border-line bg-[#fbfbfc] px-4 py-2 text-[10.5px] font-medium uppercase tracking-wider text-faint">
          <span>Candidate</span>
          <span>Started at</span>
          <span>Duration</span>
          <span>Score</span>
          <span>Proctoring</span>
          <span>Status</span>
        </div>
        {INTERVIEWS.map((r, i) => (
          <div
            key={r.name}
            className={`grid grid-cols-[1.55fr_0.9fr_0.65fr_0.85fr_0.65fr_1.15fr] items-center gap-3 border-b border-line px-4 py-2.5 last:border-0 ${heroRow && i === 0 ? "hero-row" : ""}`}
          >
            <span className="flex items-center gap-2.5">
              <Avatar name={r.name} tone={r.tone} />
              <span className="whitespace-nowrap font-medium text-ink">{r.name}</span>
              <span className="inline-flex shrink-0 items-center gap-1 rounded border border-line px-1.5 py-px text-[10px] text-subtle">
                <FileText className="size-3" /> Resume
              </span>
            </span>
            <span className="whitespace-nowrap text-[12px] text-subtle">{r.started}</span>
            <span className="font-mono text-[12px] text-subtle">{r.dur}</span>
            <span>{r.score ? <ScoreBar value={r.score} /> : <span className="text-[12px] text-faint">—</span>}</span>
            <span>
              {r.flag ? (
                <span className="inline-flex items-center gap-1 text-[11px] text-warn">
                  <CircleAlert className="size-3.5" /> 1 flag
                </span>
              ) : r.score ? (
                <span className="text-[11px] text-ok">Clean</span>
              ) : (
                <span className="text-[11px] text-faint">—</span>
              )}
            </span>
            <span className="relative">
              {/* Hero loop: the recruiter clicks this pill and it flips to "Moved on". */}
              {heroRow && i === 0 && (
                <span className="hero-pill-new absolute left-0 top-1/2 inline-flex -translate-y-1/2 whitespace-nowrap rounded-full bg-ok-soft px-2 py-0.5 text-[11px] font-medium text-ok opacity-0">
                  Moved on
                </span>
              )}
              <span
                className={`${heroRow && i === 0 ? "hero-pill-old " : ""}inline-flex whitespace-nowrap rounded-full px-2 py-0.5 text-[11px] font-medium ${
                  r.status === "Awaiting decision"
                    ? "bg-brand-50 text-brand"
                    : r.status === "Moved on"
                      ? "bg-ok-soft text-ok"
                      : "bg-canvas text-subtle"
                }`}
              >
                {r.status}
              </span>
            </span>
          </div>
        ))}
      </div>
    </AtsShell>
  );
}

/* ---------------- 5. Decide with evidence ---------------- */

export function DecisionScreen() {
  return (
    <AtsShell
      active="interviews"
      crumb="Interviews / AI screening interview"
      title="Aarav Mehta"
      actions={
        <>
          <Btn>Reject</Btn>
          <Btn primary>Move to Coding round →</Btn>
        </>
      }
    >
      <div className="grid grid-cols-[1.35fr_1fr] gap-5">
        <div>
          <div className="relative aspect-video overflow-hidden rounded-xl bg-[#0d1017]">
            <CandidatePhoto who="aarav" className="object-[50%_35%]" />
            <span className="absolute left-3 top-3 rounded bg-black/50 px-1.5 py-0.5 font-mono text-[10px] text-white">Q3 · 08:41</span>
            <div className="absolute inset-x-3 bottom-3 flex items-center gap-3 rounded-lg bg-black/50 px-3 py-1.5 backdrop-blur">
              <Play className="size-3.5 fill-white text-white" />
              <span className="h-1 flex-1 rounded-full bg-white/20">
                <span className="block h-full w-[36%] rounded-full bg-white" />
              </span>
              <span className="font-mono text-[10px] text-white/70">24:10</span>
            </div>
          </div>
          <ul className="mt-3 space-y-1.5">
            {[
              ["Q2", "Tell me about a production incident you owned.", "8.6"],
              ["Follow-up", "How did you find the root cause so quickly?", "9.1"],
              ["Follow-up", "What would you change in that system today?", "8.8"],
            ].map(([tag, q, s]) => (
              <li key={q} className="flex items-center gap-3 rounded-lg border border-line px-3 py-2">
                <span className={`w-16 shrink-0 font-mono text-[10.5px] ${tag === "Follow-up" ? "text-brand" : "text-faint"}`}>{tag}</span>
                <span className="flex-1 truncate text-[12.5px] text-ink">{q}</span>
                <span className="font-mono text-[12px] font-medium text-ink">{s}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="space-y-3">
          <div className="rounded-xl border border-line p-4">
            <p className="text-[11px] font-medium uppercase tracking-wider text-faint">Overall</p>
            <p className="mt-1 font-mono text-[40px] font-medium leading-none text-ink">
              87<span className="text-[16px] text-faint">/100</span>
            </p>
            <div className="mt-3 grid grid-cols-2 gap-2">
              {[
                ["Communication", "8.5"],
                ["Technical", "9.0"],
                ["Resume match", "92"],
                ["Coding", "Next round"],
              ].map(([k, v]) => (
                <div key={k} className="rounded-lg bg-canvas px-2.5 py-2">
                  <p className="text-[10.5px] text-subtle">{k}</p>
                  <p className="font-mono text-[13px] font-medium text-ink">{v}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-xl border border-line p-4">
            <p className="text-[11px] font-medium uppercase tracking-wider text-faint">Proctoring</p>
            <ul className="mt-2 space-y-1.5 text-[12px]">
              {[
                ["Email verified", "Yes"],
                ["Device", "Locked"],
                ["Fullscreen", "Kept"],
                ["Tab switches", "0"],
              ].map(([k, v]) => (
                <li key={k} className="flex justify-between">
                  <span className="text-subtle">{k}</span>
                  <span className="font-medium text-ink">{v}</span>
                </li>
              ))}
            </ul>
          </div>
          <p className="flex items-center gap-1.5 text-[12px] text-ok">
            <BadgeCheck className="size-4" /> Strong match for this role
          </p>
        </div>
      </div>
    </AtsShell>
  );
}

/** Neutral head-and-shoulders shape for video tiles (never a real person). */
/**
 * Sample candidates on webcam (AI-generated images supplied by the team, not real people).
 * Aarav is the recruiter-side candidate; Sanya is the one in the candidate flow. Fills its positioned parent.
 */
export function CandidatePhoto({ who, className = "" }: { who: "aarav" | "sanya"; className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- static export, unoptimized images
    <img
      src={assetPath(`/images/${who}.webp`)}
      alt=""
      width={1200}
      height={900}
      loading="lazy"
      decoding="async"
      className={`absolute inset-0 size-full object-cover ${className}`}
    />
  );
}
