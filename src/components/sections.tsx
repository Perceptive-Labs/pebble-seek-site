import type { CSSProperties } from "react";
import { ArrowUpRight, Building2, FileUp, MousePointer2, Play, Scale } from "lucide-react";
import { HugeiconsIcon, type IconSvgElement } from "@hugeicons/react";
import {
  FullScreenIcon,
  LaptopIcon,
  LockIcon,
  Mail01Icon,
  Mic01Icon,
  PasswordValidationIcon,
  ViewIcon,
  WebcamIcon,
} from "@hugeicons/core-free-icons";
import { TRY_IT_URL } from "@/lib/site";
import { ApplicantsScreen, DecisionScreen, InterviewsScreen, RoundsScreen, ScorecardScreen, CandidatePhoto } from "./ats";
import { CodingScreen, DeviceScreen, InterviewRoomScreen, InviteScreen, VerifyScreen } from "./candidate";
import { PebbleAiIcon } from "./PebbleAiIcon";
import { Scaled } from "./Scaled";
import type { Chapter } from "./ScrollStory";
import { BrowserFrame, Eyebrow } from "./ui";
import { HeroLoopSync } from "./HeroLoopSync";

/* ---------------- Hero composite ---------------- */

export function HeroVisual() {
  return (
    <div className="relative">
      {/* glow */}
      <div aria-hidden className="absolute -inset-x-10 -top-10 bottom-0 -z-10 bg-[radial-gradient(50%_60%_at_50%_40%,rgb(37_99_235/0.18),transparent_70%)] blur-2xl" />
      <BrowserFrame>
        <Scaled width={1180}>
          <InterviewsScreen heroRow />
        </Scaled>
      </BrowserFrame>

      {/* Floating: the AI interview happening right now */}
      <div
        aria-hidden
        className="absolute -bottom-10 -left-3 hidden w-[300px] overflow-hidden rounded-2xl bg-[#07090f] p-4 text-white shadow-screen ring-1 ring-white/10 sm:block lg:-left-10"
      >
        <div className="flex items-center justify-between font-mono text-[10px] text-white/50">
          <span>AI interview · live</span>
          <span className="flex items-center gap-1 text-white/80">
            <span className="size-1.5 rounded-full bg-red-500" /> REC 08:41
          </span>
        </div>
        <div className="mt-3 flex items-center gap-3">
          <span className="relative inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-[radial-gradient(circle_at_35%_30%,#93c5fd,#2563eb_55%,#0b2a6b)] shadow-[0_0_24px_rgb(37_99_235/0.6)]">
            <PebbleAiIcon className="size-5 text-white" />
          </span>
          <p className="text-[12.5px] leading-snug text-white/85">How did you stop an order being charged twice?</p>
        </div>
        <div className="mt-3 flex items-center gap-2 rounded-lg bg-white/5 px-2.5 py-1.5">
          <span className="flex h-3.5 items-end gap-0.5">
            {[50, 90, 60, 100, 70, 40].map((h, i) => (
              <span key={i} className="animate-wave w-0.5 origin-bottom rounded-full bg-emerald-400" style={{ height: `${h}%`, animationDelay: `${i * 0.1}s` }} />
            ))}
          </span>
          <span className="truncate text-[11px] text-white/60">Aarav is answering…</span>
        </div>
      </div>

      {/* The recruiter clicks Aarav's "Awaiting decision" status, it flips to "Moved on", a toast confirms. */}
      <div aria-hidden className="pointer-events-none absolute left-[85.5%] top-[54.5%] hidden sm:block">
        <HeroLoopSync />
        <div className="hero-cursor relative">
          <span className="hero-click absolute -left-3 -top-3 size-6 rounded-full bg-azure/40" />
          <MousePointer2 className="size-5 fill-ink text-white drop-shadow" />
          <span className="ml-4 mt-0.5 inline-block rounded-md bg-ink px-1.5 py-0.5 text-[10px] font-medium text-white">Recruiter</span>
        </div>
      </div>
      <div
        aria-hidden
        className="hero-toast absolute -right-2 top-14 hidden items-center gap-2.5 rounded-xl bg-white px-3.5 py-2.5 text-[12.5px] shadow-float ring-1 ring-black/5 sm:flex lg:-right-8"
      >
        <span className="inline-flex size-6 items-center justify-center rounded-full bg-ok-soft text-ok">✓</span>
        <span>
          <span className="block font-medium text-ink">Aarav Mehta → Coding round</span>
          <span className="text-[11px] text-subtle">Invite emailed automatically</span>
        </span>
      </div>
    </div>
  );
}

/* ---------------- Capability strip ---------------- */

export function CapabilityStrip() {
  // Each word jumps to the part of the page that shows that step.
  const items = [
    { t: "Screen", href: "#story-role" },
    { t: "Rank", href: "#story-rank" },
    { t: "Interview", href: "#interview" },
    { t: "Assess", href: "#story-code" },
    { t: "Proctor", href: "#integrity" },
    { t: "Decide", href: "#story-decide" },
    { t: "Hire", href: "#hire" },
  ];
  return (
    <div className="mx-auto mt-24 max-w-5xl px-5 sm:px-8">
      <p className="text-center font-mono text-[11px] uppercase tracking-[0.18em] text-faint">Every step of the hire, one platform</p>
      <ul className="mt-5 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 font-display text-[1.6rem] text-ink/80 sm:text-[2rem]">
        {items.map(({ t, href }, i) => (
          <li key={t} className="flex items-center gap-3">
            {i > 0 && <span aria-hidden className="size-1 rounded-full bg-line-strong" />}
            <a
              href={href}
              className={`rounded-md underline-offset-[6px] decoration-1 transition-colors hover:text-azure hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-azure ${i === 2 ? "italic text-azure" : ""}`}
            >
              {t}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ---------------- Recruiter + candidate stories ---------------- */

const shot = (node: React.ReactNode, width = 900) => (
  <BrowserFrame>
    <Scaled width={width}>{node}</Scaled>
  </BrowserFrame>
);
const roomShot = (node: React.ReactNode) => (
  <BrowserFrame dark url="Secure interview · Acme Engineering">
    <Scaled width={820}>{node}</Scaled>
  </BrowserFrame>
);

export const RECRUITER_CHAPTERS: Chapter[] = [
  {
    id: "role",
    kicker: "Open a role",
    title: "A scorecard, written from your job description.",
    body: "Paste the JD. PebbleSeek turns it into weighted skills (mandatory, core and bonus) that you can tune before a single resume comes in.",
    visual: shot(<ScorecardScreen />),
  },
  {
    id: "rounds",
    kicker: "Design your rounds",
    title: "Your hiring process, exactly as you run it.",
    body: "Add the rounds this role needs, each with its type, its own email and its own opening questions. Per organisation, department or job.",
    visual: shot(<RoundsScreen />),
  },
  {
    id: "rank",
    kicker: "Rank every applicant",
    title: "The best matches rise to the top. On their own.",
    body: "Every resume is scored against the scorecard, with the matched skills right there. Select the best and move them on in one click.",
    visual: shot(<ApplicantsScreen />),
  },
  {
    id: "track",
    kicker: "Track every round",
    title: "Who took it, who hasn’t, who’s waiting on you.",
    body: "Each round shows completed and pending interviews, scores, proctoring flags and the candidates awaiting your decision.",
    visual: shot(<InterviewsScreen />),
  },
  {
    id: "decide",
    kicker: "Decide with evidence",
    title: "The recording, the transcript, the scores. Side by side.",
    body: "Replay any answer, see how each follow-up was scored and check the integrity report before you move someone forward.",
    visual: shot(<DecisionScreen />),
  },
];

export const CANDIDATE_CHAPTERS: Chapter[] = [
  {
    id: "invite",
    kicker: "The invite",
    title: "One email. No app, no calendar.",
    body: "Candidates get a personal invite for the round and take it whenever they’re ready before it expires, with reminders along the way.",
    visual: roomShot(<InviteScreen />),
  },
  {
    id: "verify",
    kicker: "Verify",
    title: "A one-time code proves it’s really them.",
    body: "The email is verified before the interview starts, and the session is locked to a single device.",
    visual: roomShot(<VerifyScreen />),
  },
  {
    id: "check",
    kicker: "Get set",
    title: "A ten-second check, then they’re in.",
    body: "Camera, microphone and fullscreen are checked up front, so nothing breaks halfway through.",
    visual: roomShot(<DeviceScreen />),
  },
  {
    id: "room",
    kicker: "The interview",
    title: "A conversation, not a questionnaire.",
    body: "The AI asks your questions out loud, listens, and follows up on what the candidate actually said.",
    visual: roomShot(<InterviewRoomScreen />),
  },
  {
    id: "code",
    kicker: "Coding round",
    title: "Real code, in their language, auto-checked.",
    body: "Technical rounds open a full editor. Solutions run against test cases, and the results land next to the interview scores.",
    visual: roomShot(<CodingScreen />),
  },
];

/* ---------------- Languages and stacks ---------------- */

const LANGS = ["Python", "JavaScript", "TypeScript", "Java", "C++", "C#", "Go", "Rust", "Kotlin", "Swift", "Ruby", "PHP", "Scala"];
const STACKS = ["React", "Node.js", "Django", "FastAPI", "Spring Boot", ".NET", "Kubernetes", "AWS", "GCP", "PostgreSQL", "Kafka", "Terraform", "PyTorch", "LLM apps"];

function Marquee({ items, reverse = false }: { items: string[]; reverse?: boolean }) {
  const row = [...items, ...items];
  return (
    <div className="fade-x overflow-hidden">
      <ul
        className="flex w-max animate-marquee gap-10 py-3"
        style={reverse ? ({ animationDirection: "reverse" } as CSSProperties) : undefined}
      >
        {row.map((t, i) => (
          <li key={i} aria-hidden={i >= items.length} className="whitespace-nowrap font-mono text-[15px] text-white/55 sm:text-lg">
            {t}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Languages() {
  return (
    <div className="mx-auto max-w-6xl px-5 pb-24 sm:px-8 md:pb-32">
      <div className="grid grid-cols-1 gap-10 border-t border-white/10 pt-16 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] md:items-center">
        <div>
          <Eyebrow dark>Languages & stacks</Eyebrow>
          <h2 id="languages-title" className="mt-5 text-[2.4rem] leading-[1.05] text-white sm:text-5xl">
            Hire for <em className="italic text-brand-300">any</em> stack.
          </h2>
          <p className="mt-4 max-w-sm text-white/55">Coding rounds in the languages your team actually uses, and AI interviews that speak your stack.</p>
        </div>
        <div className="min-w-0 space-y-2">
          <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-white/35">Coding rounds</p>
          <Marquee items={LANGS} />
          <p className="pt-3 font-mono text-[10.5px] uppercase tracking-[0.16em] text-white/35">AI interviews</p>
          <Marquee items={STACKS} reverse />
        </div>
      </div>
    </div>
  );
}

/* ---------------- Integrity ---------------- */

export function IntegrityPanel() {
  const log: [string, string, "ok" | "warn" | "muted"][] = [
    ["09:58", "Email verified with one-time code", "ok"],
    ["09:58", "Session locked to this device", "ok"],
    ["10:00", "Fullscreen on · interview started", "ok"],
    ["10:14", "Tab switch · back after 3s", "warn"],
    ["10:21", "Camera interruption · 1s", "warn"],
    ["10:24", "Interview completed", "muted"],
  ];
  return (
    <div aria-hidden className="relative overflow-hidden rounded-2xl bg-[#07090f] p-6 text-white shadow-screen ring-1 ring-white/10">
      <div className="absolute -right-24 -top-24 size-72 rounded-full bg-azure/25 blur-3xl" />
      <div className="relative flex items-center justify-between">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/45">Integrity report · Aarav Mehta</p>
        <span className="rounded-full bg-amber-400/10 px-2.5 py-0.5 text-[11px] text-amber-300 ring-1 ring-amber-300/20">2 signals</span>
      </div>
      <ol className="relative mt-5 space-y-0">
        {log.map(([t, e, tone], i) => (
          <li key={i} className="flex gap-4">
            <span className="w-11 shrink-0 pt-0.5 font-mono text-[11px] text-white/35">{t}</span>
            <span className="relative flex flex-col items-center">
              <span className={`mt-1.5 size-2 rounded-full ${tone === "ok" ? "bg-emerald-400" : tone === "warn" ? "bg-amber-300" : "bg-white/40"}`} />
              {i < log.length - 1 && <span className="w-px flex-1 bg-white/10" />}
            </span>
            <span className={`pb-4 text-[13.5px] ${tone === "warn" ? "text-amber-200" : "text-white/75"}`}>{e}</span>
          </li>
        ))}
      </ol>
      <p className="relative mt-1 rounded-lg bg-white/5 px-3 py-2 text-[12px] text-white/55">
        If a candidate stays away too long, the interview ends on its own.
      </p>
    </div>
  );
}

export const INTEGRITY_POINTS = [
  { icon: PasswordValidationIcon, badge: Mail01Icon, title: "Verified identity", text: "One-time code to the candidate’s email." },
  { icon: LaptopIcon, badge: LockIcon, title: "One device", text: "Each session is locked to a single device." },
  { icon: FullScreenIcon, badge: ViewIcon, title: "Fullscreen, watched", text: "Tab switches are logged with timestamps." },
  { icon: WebcamIcon, badge: Mic01Icon, title: "Mic & camera", text: "Interruptions are recorded next to the scores." },
];

/** A lit glass tile for a Hugeicons icon on dark surfaces, with a small status badge. */
export function GlassIcon({ icon, badge }: { icon: IconSvgElement; badge: IconSvgElement }) {
  return (
    <span aria-hidden className="relative inline-flex size-12 items-center justify-center">
      {/* glow */}
      <span className="absolute inset-0 rounded-2xl bg-azure/30 blur-xl" />
      {/* gradient hairline border */}
      <span className="absolute inset-0 rounded-2xl bg-gradient-to-b from-white/30 via-white/10 to-white/[0.03] p-px">
        <span className="block size-full rounded-[15px] bg-[radial-gradient(120%_100%_at_30%_0%,#1d3a7a_0%,#0c1428_55%,#090d18_100%)] shadow-[inset_0_1px_0_rgb(255_255_255/0.12)]" />
      </span>
      <HugeiconsIcon icon={icon} size={22} strokeWidth={1.5} color="currentColor" className="relative text-white" />
      <span className="absolute -bottom-1 -right-1 inline-flex size-5 items-center justify-center rounded-full bg-gradient-to-b from-sky to-azure text-[#07080c] shadow-[0_0_10px_rgb(56_189_248/0.6)] ring-2 ring-night">
        <HugeiconsIcon icon={badge} size={11} strokeWidth={2.5} color="currentColor" />
      </span>
    </span>
  );
}


/* ---------------- Bento ---------------- */

export function Bento() {
  return (
    <div className="grid gap-4 md:grid-cols-6">
      {/* Departments & permissions */}
      <article data-reveal className="relative overflow-hidden rounded-2xl border border-line bg-white p-6 md:col-span-4">
        <Building2 className="size-5 text-azure" />
        <h3 className="mt-4 text-xl">Departments & permission groups</h3>
        <p className="mt-1.5 max-w-sm text-subtle">Each team runs its own jobs, rounds and emails. You decide who can see and do what.</p>
        <div aria-hidden className="mt-6 grid gap-3 sm:grid-cols-[0.9fr_1.1fr]">
          <ul className="space-y-1.5 text-[13px]">
            {[
              ["Engineering", 12],
              ["Sales", 5],
              ["Design", 3],
            ].map(([d, n], i) => (
              <li key={d} className={`flex items-center justify-between rounded-lg px-3 py-2 ${i === 0 ? "bg-ink text-white" : "bg-canvas text-ink"}`}>
                {d}
                <span className={`font-mono text-[11px] ${i === 0 ? "text-white/60" : "text-faint"}`}>{n} jobs</span>
              </li>
            ))}
          </ul>
          <div className="rounded-xl border border-line p-3">
            <p className="text-[11px] font-medium uppercase tracking-wider text-faint">Hiring manager</p>
            <div className="mt-2 flex flex-wrap gap-1.5 text-[11.5px]">
              {[
                ["View candidates", true],
                ["Score interviews", true],
                ["Move rounds", true],
                ["Edit jobs", false],
                ["Settings", false],
              ].map(([p, on]) => (
                <span key={p as string} className={`rounded-md px-2 py-1 ${on ? "bg-brand-50 text-brand" : "bg-canvas text-faint line-through"}`}>
                  {p}
                </span>
              ))}
            </div>
          </div>
        </div>
      </article>

      {/* Emails */}
      <article data-reveal className="rounded-2xl border border-line bg-white p-6 md:col-span-2">
        <h3 className="text-xl">Emails that send themselves</h3>
        <p className="mt-1.5 text-subtle">Your templates for every round, plus automatic reminders before an invite expires.</p>
        <ol aria-hidden className="mt-6 space-y-2 text-[12.5px]">
          {["Invite · AI interview", "Reminder · 2 days left", "Reminder · 1 day left", "Reminder · last day", "Rejection · scheduled"].map((t, i) => (
            <li key={t} className="flex items-center gap-2.5">
              <span className={`size-1.5 rounded-full ${i === 0 ? "bg-azure" : i === 4 ? "bg-bad" : "bg-line-strong"}`} />
              <span className="text-ink">{t}</span>
            </li>
          ))}
        </ol>
      </article>

      {/* Recording + transcript */}
      <article data-reveal className="rounded-2xl border border-line bg-white p-6 md:col-span-2">
        <h3 className="text-xl">Every answer, on record</h3>
        <p className="mt-1.5 text-subtle">Recording, transcript and a score for every question.</p>
        <div aria-hidden className="relative mt-6 aspect-video overflow-hidden rounded-xl bg-[#0d1017]">
          <CandidatePhoto who="aarav" className="object-[50%_35%]" />
          <span className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <span className="absolute bottom-3 left-3 inline-flex size-9 items-center justify-center rounded-full bg-white/90 shadow-float">
            <Play className="size-3.5 fill-ink text-ink" />
          </span>
          <span className="absolute bottom-[22px] left-14 right-3 h-1 rounded-full bg-white/25">
            <span className="block h-full w-[42%] rounded-full bg-white" />
          </span>
        </div>
      </article>

      {/* Fair */}
      <article data-reveal className="rounded-2xl border border-line bg-white p-6 md:col-span-2">
        <Scale className="size-5 text-azure" />
        <h3 className="mt-4 text-xl">Fair by design</h3>
        <p className="mt-1.5 text-subtle">Everyone in a round starts from the same questions and is scored on the same scale.</p>
      </article>

      {/* Mock */}
      <article data-reveal className="relative overflow-hidden rounded-2xl bg-ink p-6 text-white md:col-span-2">
        <div className="absolute -bottom-16 -right-10 size-48 rounded-full bg-azure/40 blur-3xl" />
        <FileUp className="relative size-5 text-brand-300" />
        <h3 className="relative mt-4 text-xl text-white">Try it as a candidate</h3>
        <p className="relative mt-1.5 text-white/60">Upload a resume and take a mock interview yourself, before you send one.</p>
        <a href="#try" className="relative mt-6 inline-flex items-center gap-1.5 text-[14px] font-medium text-brand-300 hover:text-white">
          Pick a role <ArrowUpRight aria-hidden className="size-4" />
        </a>
      </article>
    </div>
  );
}

/* ---------------- Try a PebbleSeek interview ---------------- */

const ROLES = [
  { role: "Forward Deployed Engineer", task: "Customer-facing builds and integrations", slug: "fde" },
  { role: "AI Engineer", task: "LLM features in production", slug: "ai-engineer" },
  { role: "Full-stack Engineer", task: "Product from database to UI", slug: "full-stack" },
  { role: "Platform / DevOps Engineer", task: "Infra, reliability, delivery", slug: "platform" },
  { role: "Data Engineer", task: "Pipelines, warehouses, quality", slug: "data" },
  { role: "AI Product Manager", task: "Prioritising and shipping with AI", slug: "ai-pm" },
];

export function TryRoles() {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {ROLES.map((r, i) => (
        <li key={r.slug} data-reveal style={{ transitionDelay: `${i * 60}ms` }}>
          <a
            href={`${TRY_IT_URL}&utm_content=mock-${r.slug}`}
            className="group relative flex h-56 flex-col justify-end overflow-hidden rounded-2xl bg-[#07090f] p-6 text-white ring-1 ring-black/5 transition-transform duration-500 hover:-translate-y-1"
          >
            {/* dotted ripple, like sound waves from the AI */}
            <span
              aria-hidden
              className="absolute inset-x-0 -top-24 h-72 opacity-70 transition-opacity duration-500 group-hover:opacity-100"
              style={{
                backgroundImage: "repeating-radial-gradient(circle at 50% 0%, rgb(125 211 252 / 0.5) 0 1px, transparent 1px 14px)",
                maskImage: "radial-gradient(60% 70% at 50% 0%, #000 30%, transparent 75%)",
                WebkitMaskImage: "radial-gradient(60% 70% at 50% 0%, #000 30%, transparent 75%)",
              }}
            />
            <span aria-hidden className="absolute inset-x-0 top-0 h-40 bg-[radial-gradient(50%_80%_at_50%_0%,rgb(37_99_235/0.35),transparent)]" />
            <span className="relative font-display text-[1.7rem] leading-tight">{r.role}</span>
            <span className="relative mt-1 text-[13px] text-white/55">{r.task}</span>
            <span className="relative mt-4 inline-flex items-center gap-1.5 text-[13px] font-medium text-brand-300">
              Try a mock interview <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}

