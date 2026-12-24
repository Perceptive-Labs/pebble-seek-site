/**
 * Candidate-side screens: a redesigned, premium take on the AI interview flow
 * (invite → verify → device check → interview room → coding round). Sample data only; decorative.
 */
import { Check, Mic, Monitor, PhoneOff, Video, Wifi } from "lucide-react";
import { assetPath } from "@/lib/site";
import { PebbleAiIcon } from "./PebbleAiIcon";
import { CandidatePhoto } from "./ats";

function Stage({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <div aria-hidden className={`relative flex min-h-[460px] items-center justify-center overflow-hidden p-8 text-[13px] ${dark ? "bg-[#07090f] text-white/80" : "bg-[#f7f8fb] text-body"}`}>
      {children}
    </div>
  );
}

/* 1. Invite email */
export function InviteScreen() {
  return (
    <Stage>
      <div className="absolute inset-0 dot-grid opacity-60" />
      <div className="relative w-[440px] rounded-2xl bg-white shadow-float ring-1 ring-black/5">
        <div className="flex items-center gap-3 border-b border-line px-5 py-3.5">
          <span className="inline-flex size-8 items-center justify-center rounded-full bg-ink">
            {/* eslint-disable-next-line @next/next/no-img-element -- static export */}
            <img src={assetPath("/brand/mark-light.png")} alt="" width={18} height={18} className="size-4.5 brightness-0 invert" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-[12.5px] font-medium text-ink">Acme Engineering via PebbleSeek</p>
            <p className="text-[11px] text-faint">to sanya.kapoor@…</p>
          </div>
          <span className="font-mono text-[10.5px] text-faint">09:00</span>
        </div>
        <div className="px-5 py-5">
          <p className="font-display text-[26px] leading-tight text-ink">Your interview for Senior Backend Engineer</p>
          <p className="mt-3 leading-relaxed">Hi Sanya, you&apos;re invited to a short AI interview. Take it whenever you&apos;re ready: no app, no scheduling.</p>
          <span className="mt-5 inline-flex h-10 items-center rounded-full bg-ink px-5 text-[13px] font-medium text-white">Start your interview →</span>
          <div className="mt-5 flex items-center gap-4 border-t border-line pt-4 text-[11.5px] text-subtle">
            <span>≈ 25 minutes</span>
            <span className="size-1 rounded-full bg-line-strong" />
            <span>Expires in 5 days</span>
            <span className="size-1 rounded-full bg-line-strong" />
            <span>Camera + mic</span>
          </div>
        </div>
      </div>
    </Stage>
  );
}

/* 2. Verify with a one-time code */
export function VerifyScreen() {
  return (
    <Stage>
      <div className="absolute inset-0 bg-[radial-gradient(60%_60%_at_50%_40%,rgb(37_99_235/0.10),transparent)]" />
      <div className="relative w-[380px] rounded-2xl bg-white p-7 text-center shadow-float ring-1 ring-black/5">
        <span className="mx-auto inline-flex size-11 items-center justify-center rounded-2xl bg-brand-50 text-brand">
          <PebbleAiIcon className="size-5" />
        </span>
        <p className="mt-4 font-display text-[28px] leading-tight text-ink">Check your inbox</p>
        <p className="mt-1.5 text-subtle">We sent a 6-digit code to s•••••@gmail.com</p>
        <div className="mt-6 flex justify-center gap-2">
          {["4", "8", "1", "7", "", ""].map((d, i) => (
            <span
              key={i}
              className={`inline-flex h-12 w-10 items-center justify-center rounded-xl border font-mono text-[18px] font-medium text-ink ${
                i === 4 ? "border-azure shadow-[0_0_0_4px_rgb(37_99_235/0.12)]" : "border-line-strong"
              }`}
            >
              {d}
              {i === 4 && <span className="animate-blink h-5 w-px bg-ink" />}
            </span>
          ))}
        </div>
        <p className="mt-5 text-[11.5px] text-faint">This session will be locked to this device.</p>
      </div>
    </Stage>
  );
}

/* 3. Device check */
export function DeviceScreen() {
  const checks: [typeof Video, string, string][] = [
    [Video, "Camera", "HD webcam"],
    [Mic, "Microphone", "Picking you up"],
    [Monitor, "Fullscreen", "Required during the interview"],
    [Wifi, "Connection", "Stable"],
  ];
  return (
    <Stage>
      <div className="relative grid w-[620px] grid-cols-[1.1fr_1fr] gap-5 rounded-2xl bg-white p-5 shadow-float ring-1 ring-black/5">
        <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-[#0d1017]">
          <CandidatePhoto who="sanya" className="object-[54%_center]" />
          <span className="absolute bottom-3 left-3 flex h-6 items-end gap-0.5 rounded-md bg-black/40 px-2 py-1">
            {[40, 70, 100, 60, 85, 50, 75].map((h, i) => (
              <span key={i} className="animate-wave w-1 origin-bottom rounded-full bg-emerald-400" style={{ height: `${h}%`, animationDelay: `${i * 0.09}s` }} />
            ))}
          </span>
        </div>
        <div className="flex flex-col">
          <p className="font-display text-[26px] leading-tight text-ink">Quick check before you start</p>
          <ul className="mt-4 space-y-2.5">
            {checks.map(([Icon, k, v]) => (
              <li key={k} className="flex items-center gap-3">
                <span className="inline-flex size-8 items-center justify-center rounded-lg bg-canvas text-ink">
                  <Icon className="size-4" />
                </span>
                <span className="flex-1">
                  <span className="block font-medium text-ink">{k}</span>
                  <span className="text-[11.5px] text-subtle">{v}</span>
                </span>
                <span className="inline-flex size-5 items-center justify-center rounded-full bg-ok text-white">
                  <Check className="size-3" strokeWidth={3} />
                </span>
              </li>
            ))}
          </ul>
          <span className="mt-auto inline-flex h-10 items-center justify-center rounded-full bg-ink text-[13px] font-medium text-white">I&apos;m ready</span>
        </div>
      </div>
    </Stage>
  );
}

/* 4. The interview room */
export function InterviewRoomScreen() {
  return (
    <Stage dark>
      <div className="absolute inset-0 bg-[radial-gradient(55%_60%_at_50%_42%,rgb(37_99_235/0.22),transparent_70%)]" />
      <div className="absolute inset-x-0 top-0 flex items-center justify-between px-6 py-4">
        <span className="text-[12px] text-white/60">Senior Backend Engineer · AI interview</span>
        <span className="flex items-center gap-4">
          <span className="font-mono text-[11px] text-white/60">Question 3</span>
          <span className="flex items-center gap-1.5 rounded-full bg-white/5 px-2.5 py-1 font-mono text-[11px] text-white ring-1 ring-white/10">
            <span className="size-1.5 rounded-full bg-red-500" /> REC 12:48
          </span>
        </span>
      </div>
      <div className="relative flex w-full max-w-[620px] flex-col items-center text-center">
        {/* The AI's presence: a breathing orb of rings. */}
        <div className="relative size-28">
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="absolute inset-0 rounded-full border border-sky/30"
              style={{ transform: `scale(${1 + i * 0.28})`, opacity: 0.7 - i * 0.2 }}
            />
          ))}
          <span className="absolute inset-3 rounded-full bg-[radial-gradient(circle_at_35%_30%,#93c5fd,#2563eb_55%,#0b2a6b)] shadow-[0_0_60px_rgb(37_99_235/0.6)]" />
          <PebbleAiIcon className="absolute left-1/2 top-1/2 size-8 -translate-x-1/2 -translate-y-1/2 text-white" />
        </div>
        <p className="mt-9 font-mono text-[10.5px] uppercase tracking-[0.18em] text-sky/80">Follow-up</p>
        <p className="mt-2 font-display text-[30px] leading-[1.15] text-white">
          You mentioned idempotent consumers. How did you stop an order being charged twice?
        </p>
        <div className="mt-7 flex items-center gap-3 rounded-full bg-white/5 px-4 py-2 ring-1 ring-white/10">
          <span className="flex h-4 items-end gap-0.5">
            {[50, 90, 60, 100, 70, 40, 80].map((h, i) => (
              <span key={i} className="animate-wave w-0.5 origin-bottom rounded-full bg-white/80" style={{ height: `${h}%`, animationDelay: `${i * 0.1}s` }} />
            ))}
          </span>
          <span className="text-[12.5px] text-white/70">“We keyed every payment on the order ID, so a retry…”</span>
        </div>
      </div>
      <div className="absolute bottom-5 right-5 aspect-[4/3] w-36 overflow-hidden rounded-xl bg-[#121725] ring-1 ring-white/10">
        <CandidatePhoto who="sanya" className="object-[54%_40%]" />
        <span className="absolute bottom-1.5 left-2 rounded bg-black/45 px-1 text-[10px] text-white/85">You</span>
      </div>
      <div className="absolute bottom-5 left-1/2 flex -translate-x-1/2 gap-2">
        <span className="inline-flex size-10 items-center justify-center rounded-full bg-white/10 text-white ring-1 ring-white/10">
          <Mic className="size-4" />
        </span>
        <span className="inline-flex size-10 items-center justify-center rounded-full bg-red-500/90 text-white">
          <PhoneOff className="size-4" />
        </span>
      </div>
    </Stage>
  );
}

/* 5. Coding round */
export function CodingScreen() {
  return (
    <Stage dark>
      <div className="relative grid h-[400px] w-full grid-cols-[0.8fr_1.4fr] overflow-hidden rounded-xl bg-[#0c0e15] ring-1 ring-white/10">
        <div className="border-r border-white/10 p-5">
          <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-white/40">Problem 1 of 2</p>
          <p className="mt-2 font-display text-[24px] leading-tight text-white">Rate limiter</p>
          <p className="mt-3 leading-relaxed text-white/60">Allow at most N requests per user in any rolling window of T seconds.</p>
          <div className="mt-5 space-y-1.5 font-mono text-[11px]">
            {[
              ["Allows first request", true],
              ["Blocks over limit", true],
              ["Window slides", true],
              ["Keys are isolated", true],
              ["Burst at boundary", false],
            ].map(([t, ok]) => (
              <p key={t as string} className="flex items-center gap-2">
                <span className={`size-1.5 rounded-full ${ok ? "bg-emerald-400" : "bg-red-400"}`} />
                <span className={ok ? "text-white/70" : "text-red-300"}>{t}</span>
              </p>
            ))}
          </div>
        </div>
        <div className="flex flex-col">
          <div className="flex items-center justify-between border-b border-white/10 px-4 py-2">
            <span className="font-mono text-[11px] text-white/50">limiter.ts</span>
            <span className="flex items-center gap-2">
              <span className="rounded-md bg-white/5 px-2 py-0.5 font-mono text-[11px] text-white ring-1 ring-white/10">TypeScript ▾</span>
              <span className="rounded-md bg-white px-2.5 py-0.5 text-[11px] font-medium text-ink">Run tests</span>
            </span>
          </div>
          <pre className="flex-1 p-4 font-mono text-[12px] leading-[1.75] text-white/75">
            <code>
              <span className="text-white/30">1 </span><span className="text-sky">export function</span> <span className="text-amber-200">allow</span>(key: string, now: number) {"{"}{"\n"}
              <span className="text-white/30">2 </span>  const hits = (store.get(key) ?? []).filter({"\n"}
              <span className="text-white/30">3 </span>    (t) =&gt; now - t &lt; WINDOW_MS,{"\n"}
              <span className="text-white/30">4 </span>  );{"\n"}
              <span className="text-white/30">5 </span>  <span className="text-sky">if</span> (hits.length &gt;= LIMIT) <span className="text-sky">return</span> false;{"\n"}
              <span className="text-white/30">6 </span>  store.set(key, [...hits, now]);{"\n"}
              <span className="text-white/30">7 </span>  <span className="text-sky">return</span> true;<span className="animate-blink ml-0.5 inline-block h-3.5 w-px translate-y-0.5 bg-white" />{"\n"}
              <span className="text-white/30">8 </span>{"}"}
            </code>
          </pre>
          <div className="flex items-center justify-between border-t border-white/10 px-4 py-2.5 font-mono text-[11px]">
            <span className="text-emerald-400">4 / 5 tests passed</span>
            <span className="text-white/40">Auto-checked · results go to the recruiter</span>
          </div>
        </div>
      </div>
    </Stage>
  );
}
