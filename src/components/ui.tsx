import type { ReactNode } from "react";

/** Small uppercase label above a heading. */
export function Eyebrow({ children, dark = false, className = "" }: { children: ReactNode; dark?: boolean; className?: string }) {
  return (
    <p
      className={`inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.18em] ${
        dark ? "text-white/55" : "text-subtle"
      } ${className}`}
    >
      <span aria-hidden className={`h-px w-5 ${dark ? "bg-white/30" : "bg-line-strong"}`} />
      {children}
    </p>
  );
}

/** Editorial section heading: serif display, an optional italic accent and one quiet line under it. */
export function SectionHeading({
  id,
  eyebrow,
  title,
  accent,
  sub,
  dark = false,
  align = "center",
}: {
  id: string;
  eyebrow: string;
  title: ReactNode;
  accent?: ReactNode;
  sub?: ReactNode;
  dark?: boolean;
  align?: "center" | "left";
}) {
  const center = align === "center";
  return (
    <div className={center ? "mx-auto max-w-3xl text-center" : "max-w-2xl"}>
      <Eyebrow dark={dark}>{eyebrow}</Eyebrow>
      <h2
        id={id}
        className={`mt-5 text-[2.6rem] leading-[1.02] sm:text-6xl ${dark ? "text-white" : ""}`}
      >
        {title}
        {accent && (
          <>
            {" "}
            <em className={`italic ${dark ? "text-brand-300" : "text-glow"}`}>{accent}</em>
          </>
        )}
      </h2>
      {sub && <p className={`mt-5 text-lg leading-relaxed ${dark ? "text-white/60" : "text-subtle"} ${center ? "mx-auto max-w-xl" : ""}`}>{sub}</p>}
    </div>
  );
}

/** A browser window around a product screen, with the app's address in the bar. */
export function BrowserFrame({
  children,
  url = "ats.pebbleseek.com",
  dark = false,
  className = "",
}: {
  children: ReactNode;
  url?: string;
  dark?: boolean;
  className?: string;
}) {
  return (
    <div className={`overflow-hidden rounded-xl shadow-screen ${dark ? "bg-[#0c0e14]" : "bg-white"} ${className}`}>
      <div className={`flex h-9 items-center gap-3 border-b px-3.5 ${dark ? "border-white/10 bg-[#12141c]" : "border-line bg-[#fbfbfc]"}`}>
        <span className="flex gap-1.5" aria-hidden>
          <span className="size-2.5 rounded-full bg-[#ff5f57]" />
          <span className="size-2.5 rounded-full bg-[#febc2e]" />
          <span className="size-2.5 rounded-full bg-[#28c840]" />
        </span>
        <span
          className={`mx-auto flex h-5.5 min-w-0 max-w-[60%] items-center gap-1.5 truncate rounded-md px-3 font-mono text-[10.5px] ${
            dark ? "bg-white/5 text-white/50" : "bg-canvas text-subtle"
          }`}
        >
          <svg aria-hidden viewBox="0 0 16 16" className="size-2.5 shrink-0" fill="currentColor">
            <path d="M8 1a3.5 3.5 0 0 0-3.5 3.5V7H4a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1V8a1 1 0 0 0-1-1h-.5V4.5A3.5 3.5 0 0 0 8 1Zm2 6H6V4.5a2 2 0 1 1 4 0V7Z" />
          </svg>
          {url}
        </span>
        <span className="w-[42px]" aria-hidden />
      </div>
      {children}
    </div>
  );
}

/** Initials avatar with a soft tint (no photos of real people). */
export function Avatar({ name, tone = "brand", size = "md" }: { name: string; tone?: "brand" | "violet" | "teal" | "pink" | "amber" | "grey"; size?: "sm" | "md" }) {
  const tones = {
    brand: "bg-brand-50 text-brand",
    violet: "bg-r-behavioral-soft text-r-behavioral",
    teal: "bg-r-technical-soft text-r-technical",
    pink: "bg-r-mixed-soft text-r-mixed",
    amber: "bg-warn-soft text-warn",
    grey: "bg-canvas text-subtle",
  };
  const initials = name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2);
  return (
    <span
      aria-hidden
      className={`inline-flex shrink-0 items-center justify-center rounded-full font-semibold ${tones[tone]} ${
        size === "sm" ? "size-6 text-[9px]" : "size-8 text-[11px]"
      }`}
    >
      {initials}
    </span>
  );
}

/** Coloured chip for a hiring round, using the app's round-type colours. */
export function RoundChip({ type, children }: { type: "behavioral" | "technical" | "mixed" | "general" | "accept" | "reject" | "received"; children: ReactNode }) {
  const tones = {
    behavioral: "bg-r-behavioral-soft text-r-behavioral",
    technical: "bg-r-technical-soft text-r-technical",
    mixed: "bg-r-mixed-soft text-r-mixed",
    general: "bg-canvas text-body",
    accept: "bg-ok-soft text-ok",
    reject: "bg-bad-soft text-bad",
    received: "bg-canvas text-subtle",
  };
  return <span className={`inline-flex items-center whitespace-nowrap rounded-md px-1.5 py-0.5 text-[10.5px] font-medium ${tones[type]}`}>{children}</span>;
}
