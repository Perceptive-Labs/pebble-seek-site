import type { CSSProperties, ReactNode } from "react";
import {
  BadgeCheck,
  Check,
  Building2,
  ChartColumnBig,
  CirclePlay,
  Clock,
  Eye,
  FileText,
  Gauge,
  ListChecks,
  MailCheck,
  Maximize,
  MonitorSmartphone,
  ShieldCheck,
  Sparkles,
  Video,
  Wand2,
  type LucideIcon,
} from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileCta } from "@/components/MobileCta";
import { PebbleAiIcon } from "@/components/PebbleAiIcon";
import { TryButton } from "@/components/TryButton";
import {
  AfterVisual,
  BeforeVisual,
  Callout,
  CandidateFlow,
  CodingVisual,
  HeroVisual,
  InterviewVisual,
  ProctoringVisual,
  RoundsVisual,
  ScorecardVisual,
} from "@/components/Visuals";
import { FAQ } from "@/lib/faq";
import { COMPANY_LEGAL_NAME, COMPANY_URL, SITE_DESCRIPTION, SITE_NAME, SITE_URL, TRY_IT_URL } from "@/lib/site";

/* ---------- small building blocks ---------- */

function Eyebrow({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <p className={`text-sm font-semibold uppercase tracking-[0.14em] ${dark ? "text-brand-300" : "text-brand"}`}>{children}</p>
  );
}

function SectionTitle({ id, eyebrow, title, sub }: { id: string; eyebrow: string; title: string; sub?: string }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 id={id} className="mt-3 text-3xl font-extrabold leading-tight tracking-[-0.02em] sm:text-[2.75rem]">
        {title}
      </h2>
      {sub && <p className="mt-4 text-lg text-subtle">{sub}</p>}
    </div>
  );
}

/** Icon + two or three words. Used wherever a sentence would otherwise go. */
function IconTile({ icon: Icon, title, caption, dark = false }: { icon: LucideIcon; title: string; caption: string; dark?: boolean }) {
  return (
    <li
      className={`flex items-start gap-4 rounded-2xl p-5 ${
        dark ? "border border-night-line bg-night-raised" : "border border-line bg-white shadow-card"
      }`}
    >
      <span
        className={`inline-flex size-11 shrink-0 items-center justify-center rounded-xl ${
          dark ? "bg-brand/30 text-brand-300" : "bg-brand-50 text-brand"
        }`}
      >
        <Icon className="size-5" />
      </span>
      <span>
        <span className={`block font-semibold ${dark ? "text-white" : "text-ink"}`}>{title}</span>
        <span className={`mt-0.5 block text-sm ${dark ? "text-white/60" : "text-subtle"}`}>{caption}</span>
      </span>
    </li>
  );
}

/** Soft rounded "pebbles" in the background: candidates being sorted into a shortlist. */
function Pebbles() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="absolute -right-24 -top-24 h-[28rem] w-[34rem] rotate-12 rounded-[45%] bg-brand-50" />
      <div className="absolute right-[22%] top-[58%] h-40 w-56 -rotate-6 rounded-[48%] bg-brand-100/60" />
      <div className="absolute -left-20 top-[30%] h-48 w-64 rotate-6 rounded-[46%] bg-canvas" />
      <div className="absolute left-[38%] top-10 h-16 w-24 rotate-12 rounded-[50%] bg-amber/25" />
    </div>
  );
}

type FeatureProps = {
  eyebrow: string;
  title: string;
  line: string;
  visual: ReactNode;
  callouts: ReactNode;
  flip?: boolean;
};

/** One feature: a headline, one line of text, and a large visual with callouts doing the explaining. */
function Feature({ eyebrow, title, line, visual, callouts, flip = false }: FeatureProps) {
  return (
    <article data-reveal className="grid grid-cols-1 items-center gap-10 py-14 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] md:gap-16 md:py-20">
      <div className={`min-w-0 ${flip ? "md:order-2" : ""}`}>
        <Eyebrow>{eyebrow}</Eyebrow>
        <h3 className="mt-3 text-3xl font-extrabold leading-tight tracking-[-0.02em] sm:text-4xl">{title}</h3>
        <p className="mt-4 text-lg leading-relaxed text-subtle">{line}</p>
      </div>
      <div className={`relative mx-auto w-full min-w-0 max-w-xl px-2 py-6 sm:px-6 ${flip ? "md:order-1" : ""}`}>
        {visual}
        {callouts}
      </div>
    </article>
  );
}

/* ---------- structured data ---------- */

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      url: SITE_URL,
      logo: `${SITE_URL}/brand/logo-light.png`,
      parentOrganization: { "@type": "Organization", name: COMPANY_LEGAL_NAME, url: COMPANY_URL },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      description: SITE_DESCRIPTION,
      publisher: { "@id": `${SITE_URL}/#organization` },
      inLanguage: "en",
    },
    {
      "@type": "SoftwareApplication",
      "@id": `${SITE_URL}/#software`,
      name: SITE_NAME,
      applicationCategory: "BusinessApplication",
      applicationSubCategory: "Applicant tracking and AI interviewing",
      operatingSystem: "Web",
      url: TRY_IT_URL,
      description: SITE_DESCRIPTION,
      publisher: { "@id": `${SITE_URL}/#organization` },
      featureList: [
        "AI skills scorecard generated from the job description",
        "AI resume scoring and ranking",
        "Custom hiring rounds and email templates",
        "AI video interviews with follow-up questions",
        "Coding assessments with automatic test cases",
        "Interview proctoring",
        "Departments and permission groups",
      ],
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE_URL}/#faq`,
      mainEntity: FAQ.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a },
      })),
    },
  ],
};

const PIPELINE: { icon: LucideIcon; title: string; caption: string }[] = [
  { icon: FileText, title: "Job description", caption: "Paste it in" },
  { icon: ListChecks, title: "Skills scorecard", caption: "Built by AI" },
  { icon: ChartColumnBig, title: "Ranked applicants", caption: "Every resume scored" },
  { icon: Video, title: "AI interview", caption: "On their own time" },
  { icon: BadgeCheck, title: "Your shortlist", caption: "With the evidence" },
];

/** "One tool instead of four": what a team needs, and what that usually takes without PebbleSeek. */
const DIFFERENCE: { icon: LucideIcon; need: string; usually: string }[] = [
  { icon: ListChecks, need: "AI resume screening", usually: "An ATS with a screening add-on" },
  { icon: Video, need: "AI video interviews", usually: "A separate interview tool" },
  { icon: FileText, need: "Coding assessments", usually: "A coding-test platform" },
  { icon: ShieldCheck, need: "Interview proctoring", usually: "A proctoring service" },
  { icon: MailCheck, need: "Hiring rounds and emails", usually: "Your ATS plus manual emails" },
  { icon: ChartColumnBig, need: "All the evidence in one place", usually: "Spreadsheets and copy-paste" },
];

/* ---------- page ---------- */

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        // JSON-LD must be a raw string; the content is static and built from our own constants.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Header />
      <main id="main">
        {/* Hero */}
        <section className="relative isolate overflow-hidden">
          <Pebbles />
          <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 pb-20 pt-14 sm:px-8 md:grid-cols-[1fr_1.05fr] md:pb-28 md:pt-20">
            <div className="animate-rise">
              <p className="inline-flex items-center gap-2 rounded-full border border-brand-100 bg-white/80 py-1 pl-1 pr-3 text-sm font-medium text-brand">
                <span aria-hidden className="inline-flex size-6 items-center justify-center rounded-full bg-brand text-white">
                  <PebbleAiIcon className="size-4" />
                </span>
                AI resume screening and AI interviews
              </p>
              <h1 className="mt-6 text-4xl font-extrabold leading-[1.04] tracking-[-0.025em] sm:text-5xl lg:text-[3.75rem]">
                Interview every applicant. <span className="text-brand">Meet only the best.</span>
              </h1>
              <p className="mt-6 max-w-lg text-lg leading-relaxed">
                AI screens every resume and interviews your candidates. You meet the shortlist.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <TryButton size="lg" />
                <a href="#how-it-works" className="text-[15px] font-semibold text-ink hover:text-brand">
                  See how it works
                </a>
              </div>
              <ul className="mt-10 flex flex-wrap gap-2.5 text-sm font-medium text-ink">
                {[
                  { icon: Clock, t: "No scheduling" },
                  { icon: Gauge, t: "Explainable scores" },
                  { icon: ShieldCheck, t: "Built-in proctoring" },
                ].map(({ icon: Icon, t }) => (
                  <li key={t} className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3 py-1.5">
                    <Icon aria-hidden className="size-4 text-brand" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            <div className="mx-auto w-full max-w-lg animate-rise [animation-delay:120ms]">
              <HeroVisual />
            </div>
          </div>
        </section>

        {/* Before / after */}
        <section aria-labelledby="problem-title" className="border-y border-line bg-canvas">
          <div data-reveal className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-24">
            <SectionTitle id="problem-title" eyebrow="Why PebbleSeek" title="From a pile of resumes to a shortlist" />
            <div className="mt-12 grid gap-6 md:grid-cols-2">
              <div className="rounded-2xl border border-line bg-white p-6 sm:p-8">
                <p className="text-sm font-semibold uppercase tracking-wider text-subtle">Without PebbleSeek</p>
                <div className="mt-4">
                  <BeforeVisual />
                </div>
              </div>
              <div className="rounded-2xl border-2 border-brand/40 bg-white p-6 shadow-float sm:p-8">
                <p className="text-sm font-semibold uppercase tracking-wider text-brand">With PebbleSeek</p>
                <div className="mt-4">
                  <AfterVisual />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* How it works: one pipeline */}
        <section id="how-it-works" aria-labelledby="how-title" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-28">
          <SectionTitle id="how-title" eyebrow="How it works" title="One pipeline, start to shortlist" />
          <div data-reveal className="relative mt-16">
            {/* The connecting line fills left to right as the steps appear. */}
            <div aria-hidden className="absolute left-[10%] right-[10%] top-8 hidden h-0.5 bg-line lg:block">
              <div className="pipe-fill h-full origin-left bg-brand" />
            </div>
            <ol className="relative grid gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4">
              {PIPELINE.map((s, i) => {
                const Icon = s.icon;
                const last = i === PIPELINE.length - 1;
                return (
                  <li key={s.title} className="pipe-step flex flex-col items-center text-center" style={{ "--i": i } as CSSProperties}>
                    <span
                      className={`inline-flex size-16 items-center justify-center rounded-2xl shadow-card ${
                        last ? "bg-brand text-white" : "border border-line bg-white text-brand"
                      }`}
                    >
                      <Icon aria-hidden className="size-7" />
                    </span>
                    <h3 className="mt-4 text-base font-semibold">{s.title}</h3>
                    <p className="mt-1 text-sm text-subtle">{s.caption}</p>
                  </li>
                );
              })}
            </ol>
          </div>
        </section>

        {/* Features */}
        <section id="features" aria-labelledby="features-title" className="border-t border-line">
          <div className="mx-auto max-w-6xl px-5 pt-20 sm:px-8 md:pt-28">
            <SectionTitle id="features-title" eyebrow="Features" title="See it, not read about it" />
            <div className="divide-y divide-line">
              <Feature
                eyebrow="AI resume screening"
                title="Every resume, ranked."
                line="A weighted skills scorecard from your job description. Every applicant scored against it."
                visual={<ScorecardVisual />}
                callouts={
                  <>
                    <Callout icon={Wand2} place="tl">
                      Built from your JD
                    </Callout>
                    <Callout icon={ListChecks} place="br">
                      Edit any weight
                    </Callout>
                  </>
                }
              />
              <Feature
                flip
                eyebrow="Custom hiring rounds"
                title="Your hiring process, your way."
                line="Your stages, your email templates. Move candidates with one click."
                visual={<RoundsVisual />}
                callouts={
                  <>
                    <Callout icon={MailCheck} place="tr">
                      Emails per round
                    </Callout>
                    <Callout icon={Building2} place="bl">
                      Per department
                    </Callout>
                  </>
                }
              />
              <Feature
                eyebrow="AI video interviews"
                title="First interviews on autopilot."
                line="Candidates answer on camera. The AI asks follow-ups and scores every answer."
                visual={<InterviewVisual />}
                callouts={
                  <>
                    <Callout icon={Sparkles} place="tl">
                      AI follow-ups
                    </Callout>
                    <Callout icon={CirclePlay} place="br">
                      Recording + transcript
                    </Callout>
                  </>
                }
              />
              <Feature
                flip
                eyebrow="Coding assessments"
                title="Real code, auto-checked."
                line="Python challenges from a library or your own, run against test cases."
                visual={<CodingVisual />}
                callouts={
                  <>
                    <Callout icon={BadgeCheck} place="tr">
                      Test cases run automatically
                    </Callout>
                    <Callout icon={FileText} place="bl">
                      Library or custom
                    </Callout>
                  </>
                }
              />
            </div>
          </div>
        </section>

        {/* The difference: one tool instead of four */}
        <section aria-labelledby="diff-title" className="border-t border-line">
          <div className="mx-auto max-w-4xl px-5 py-20 sm:px-8 md:py-28">
            <SectionTitle id="diff-title" eyebrow="The difference" title="One tool instead of four." />
            <div data-reveal className="mt-12 overflow-hidden rounded-2xl border border-line bg-white shadow-card">
              <table className="w-full text-left text-sm">
                <thead className="bg-canvas text-xs font-semibold uppercase tracking-wider text-subtle">
                  <tr>
                    <th scope="col" className="px-4 py-3.5 sm:px-6">What you need</th>
                    <th scope="col" className="hidden px-4 py-3.5 sm:table-cell sm:px-6">Usually means</th>
                    <th scope="col" className="w-28 px-4 py-3.5 text-center text-brand sm:px-6">PebbleSeek</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {DIFFERENCE.map(({ icon: Icon, need, usually }) => (
                    <tr key={need}>
                      <th scope="row" className="px-4 py-4 font-semibold text-ink sm:px-6">
                        <span className="flex items-center gap-3">
                          <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand">
                            <Icon aria-hidden className="size-4" />
                          </span>
                          <span>
                            {need}
                            <span className="mt-0.5 block text-xs font-normal text-subtle sm:hidden">Usually: {usually}</span>
                          </span>
                        </span>
                      </th>
                      <td className="hidden px-4 py-4 text-subtle sm:table-cell sm:px-6">{usually}</td>
                      <td className="px-4 py-4 text-center sm:px-6">
                        <span className="inline-flex size-7 items-center justify-center rounded-full bg-brand text-white">
                          <Check aria-label="Included" className="size-4" strokeWidth={3} />
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Candidate flow */}
        <section aria-labelledby="flow-title" className="border-t border-line bg-canvas">
          <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-28">
            <SectionTitle id="flow-title" eyebrow="For candidates" title="No app. No scheduling." sub="Four quick screens, whenever they are ready." />
            <div data-reveal className="mt-14">
              <CandidateFlow />
            </div>
          </div>
        </section>

        {/* Integrity (dark band) */}
        <section id="integrity" aria-labelledby="integrity-title" className="bg-night text-white/75">
          <div data-reveal className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 sm:px-8 md:grid-cols-2 md:gap-16 md:py-28">
            <div>
              <Eyebrow dark>Interview integrity</Eyebrow>
              <h2 id="integrity-title" className="mt-3 text-3xl font-extrabold leading-tight tracking-[-0.02em] text-white sm:text-[2.75rem]">
                Results you can trust.
              </h2>
              <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                <IconTile dark icon={MailCheck} title="Verified email" caption="One-time code" />
                <IconTile dark icon={MonitorSmartphone} title="One device" caption="Session locked" />
                <IconTile dark icon={Maximize} title="Fullscreen" caption="Tab switches logged" />
                <IconTile dark icon={Eye} title="Mic & camera" caption="Interruptions logged" />
              </ul>
              <TryButton tone="white" className="mt-9" />
            </div>
            <div className="mx-auto w-full max-w-md">
              <ProctoringVisual />
            </div>
          </div>
        </section>

        {/* Teams */}
        <section aria-labelledby="teams-title" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-28">
          <SectionTitle id="teams-title" eyebrow="Built for teams" title="One platform for every team that hires" />
          <ul data-reveal className="mt-12 grid gap-4 md:grid-cols-3">
            <IconTile icon={Building2} title="Departments" caption="Own jobs, rounds and templates" />
            <IconTile icon={ShieldCheck} title="Permission groups" caption="Control who sees and does what" />
            <IconTile icon={CirclePlay} title="Mock interviews" caption="Try it as a candidate first" />
          </ul>
        </section>

        {/* FAQ */}
        <section id="faq" aria-labelledby="faq-title" className="border-t border-line bg-canvas">
          <div className="mx-auto max-w-3xl px-5 py-20 sm:px-8 md:py-28">
            <SectionTitle id="faq-title" eyebrow="FAQ" title="Frequently asked questions" />
            <div className="mt-12 divide-y divide-line rounded-2xl border border-line bg-white shadow-card">
              {FAQ.map((item) => (
                <details key={item.q} className="group px-6 py-5 [&_summary::-webkit-details-marker]:hidden">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4">
                    <h3 className="text-base font-semibold sm:text-lg">{item.q}</h3>
                    <span
                      aria-hidden
                      className="inline-flex size-7 shrink-0 items-center justify-center rounded-full border border-line text-brand transition-transform group-open:rotate-45"
                    >
                      +
                    </span>
                  </summary>
                  <p className="mt-3 leading-relaxed">{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section aria-labelledby="cta-title" className="px-5 py-20 sm:px-8 md:py-24">
          <div className="relative isolate mx-auto grid max-w-6xl items-center gap-12 overflow-hidden rounded-2xl bg-gradient-to-br from-brand-700 via-brand to-[#1a63d6] px-6 py-14 sm:px-12 md:grid-cols-[1.1fr_0.9fr] md:py-16">
            <div aria-hidden className="absolute -left-16 -top-20 -z-10 h-64 w-80 rotate-12 rounded-[45%] bg-white/10" />
            <div aria-hidden className="absolute -bottom-28 right-1/3 -z-10 h-72 w-96 -rotate-6 rounded-[48%] bg-brand-700/50" />
            <div>
              <p className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-sm font-medium text-white">
                <Sparkles aria-hidden className="size-3.5" /> Ready when you are
              </p>
              <h2 id="cta-title" className="mt-5 text-3xl font-extrabold leading-tight tracking-[-0.02em] text-white sm:text-[2.75rem]">
                Your best candidate is already in the pile.
              </h2>
              <p className="mt-4 max-w-md text-lg text-white/80">Let AI find them, interview them and hand you the shortlist.</p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <span className="relative inline-flex">
                  <span aria-hidden className="absolute inset-0 animate-ping rounded-xl motion-reduce:hidden bg-white/30 [animation-duration:2.4s]" />
                  <TryButton size="lg" tone="white" className="relative" />
                </span>
                <a href="#how-it-works" className="text-[15px] font-semibold text-white/90 hover:text-white">
                  See how it works
                </a>
              </div>
            </div>
            {/* A shortlist, ready to open */}
            <div aria-hidden className="relative mx-auto w-full max-w-sm">
              <div className="rotate-2 rounded-2xl bg-white p-4 shadow-float">
                <div className="flex items-center justify-between border-b border-line pb-3">
                  <p className="font-heading text-sm font-semibold text-ink">Shortlist ready</p>
                  <span className="inline-flex items-center gap-1 rounded-full bg-ok-soft px-2 py-0.5 text-xs font-semibold text-ok">
                    <BadgeCheck className="size-3.5" /> 3 of 248
                  </span>
                </div>
                <ul className="mt-3 space-y-2">
                  {[
                    ["AM", "Aarav Mehta", 92],
                    ["SK", "Sanya Kapoor", 88],
                    ["MJ", "Meera Joshi", 85],
                  ].map(([ini, n, sc]) => (
                    <li key={n} className="flex items-center gap-3 rounded-xl border border-line px-3 py-2">
                      <span className="inline-flex size-8 items-center justify-center rounded-full bg-brand-50 text-xs font-semibold text-brand">{ini}</span>
                      <span className="flex-1 text-sm font-semibold text-ink">{n}</span>
                      <span className="font-mono text-sm font-bold text-brand">{sc}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <span className="absolute -bottom-4 -left-3 inline-flex -rotate-3 items-center gap-1.5 rounded-full bg-night px-3 py-1.5 text-xs font-semibold text-white shadow-card">
                <Video className="size-3.5" /> All 3 interviewed
              </span>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      {/* Room for the fixed mobile CTA so it never covers the footer. */}
      <div aria-hidden className="h-[4.5rem] bg-night md:hidden" />
      <MobileCta />
    </>
  );
}
