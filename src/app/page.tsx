import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { TryButton } from "@/components/TryButton";
import {
  CodingVisual,
  HeroVisual,
  InterviewVisual,
  ProctoringVisual,
  RoundsVisual,
  ScorecardVisual,
} from "@/components/Visuals";
import { FAQ } from "@/lib/faq";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL, TRY_IT_URL } from "@/lib/site";

/* ---------- small building blocks ---------- */

function Eyebrow({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <p className={`text-sm font-semibold uppercase tracking-[0.14em] ${dark ? "text-amber" : "text-brand"}`}>{children}</p>
  );
}

function Check({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <li className="flex gap-3">
      <svg
        aria-hidden
        viewBox="0 0 20 20"
        className={`mt-0.5 size-5 shrink-0 ${dark ? "text-amber" : "text-brand"}`}
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="10" cy="10" r="8" strokeWidth="1.5" opacity="0.35" />
        <path d="m6.5 10.2 2.3 2.3 4.7-4.9" />
      </svg>
      <span>{children}</span>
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
  id?: string;
  eyebrow: string;
  title: string;
  body: string;
  points: string[];
  visual: React.ReactNode;
  flip?: boolean;
};

function Feature({ id, eyebrow, title, body, points, visual, flip = false }: FeatureProps) {
  return (
    <article id={id} className="grid items-center gap-10 py-14 md:grid-cols-2 md:gap-16 md:py-20">
      <div className={flip ? "md:order-2" : ""}>
        <Eyebrow>{eyebrow}</Eyebrow>
        <h3 className="mt-3 text-2xl font-semibold leading-tight sm:text-3xl">{title}</h3>
        <p className="mt-4 text-base leading-relaxed sm:text-lg">{body}</p>
        <ul className="mt-6 space-y-3 text-[15px]">
          {points.map((p) => (
            <Check key={p}>{p}</Check>
          ))}
        </ul>
      </div>
      <div className={`mx-auto w-full max-w-md ${flip ? "md:order-1" : ""}`}>{visual}</div>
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

const STEPS = [
  {
    title: "Describe the role",
    body: "Paste your job description. PebbleSeek turns it into a weighted skills scorecard you can review and adjust.",
  },
  {
    title: "Screen every applicant",
    body: "Every resume is scored against the scorecard, so the best matches rise to the top of your pipeline automatically.",
  },
  {
    title: "Let AI run the first interview",
    body: "Invite candidates to a proctored AI video interview they take on their own time, with a coding round when you need one.",
  },
  {
    title: "Decide with evidence",
    body: "Compare scores, transcripts, recordings and coding results side by side, and move the right people forward.",
  },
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
          <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 pb-20 pt-14 sm:px-8 md:grid-cols-[1.05fr_1fr] md:pb-28 md:pt-20">
            <div className="animate-rise">
              <p className="inline-flex items-center gap-2 rounded-full border border-brand-100 bg-white/80 px-3 py-1 text-sm font-medium text-brand">
                <span aria-hidden className="size-1.5 rounded-full bg-amber-600" />
                AI resume screening and AI interviews
              </p>
              <h1 className="mt-6 text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.6rem]">
                Interview every applicant. <span className="text-brand">Meet only the best.</span>
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed">
                PebbleSeek scores every resume against your job description, runs proctored AI video interviews and coding
                rounds, and hands you a ranked shortlist with the evidence behind every score.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <TryButton size="lg" />
                <a href="#how-it-works" className="text-[15px] font-semibold text-ink hover:text-brand">
                  See how it works
                </a>
              </div>
              <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm text-subtle">
                <li>No interview scheduling</li>
                <li>Scores you can explain</li>
                <li>Built-in proctoring</li>
              </ul>
            </div>
            <div className="mx-auto w-full max-w-md animate-rise [animation-delay:120ms]">
              <HeroVisual />
            </div>
          </div>
        </section>

        {/* Problem */}
        <section aria-labelledby="problem-title" className="border-y border-line bg-canvas">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <div className="max-w-3xl">
              <Eyebrow>Why PebbleSeek</Eyebrow>
              <h2 id="problem-title" className="mt-3 text-3xl font-semibold leading-tight sm:text-4xl">
                Hundreds of applicants. A handful of hours. First-round interviews that don&apos;t scale.
              </h2>
            </div>
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {[
                ["Resume piles", "Strong candidates get lost when every resume has to be read by hand."],
                ["Calendar ping-pong", "Scheduling first-round calls takes days and slows every hire down."],
                ["Gut-feel decisions", "Without consistent questions and scores, candidates are hard to compare fairly."],
              ].map(([t, b]) => (
                <div key={t} className="rounded-2xl border border-line bg-white p-6 shadow-card">
                  <h3 className="text-lg font-semibold">{t}</h3>
                  <p className="mt-2 leading-relaxed">{b}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How it works */}
        <section id="how-it-works" aria-labelledby="how-title" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-28">
          <div className="mx-auto max-w-2xl text-center">
            <Eyebrow>How it works</Eyebrow>
            <h2 id="how-title" className="mt-3 text-3xl font-semibold leading-tight sm:text-4xl">
              From job description to shortlist in four steps
            </h2>
          </div>
          <ol className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((s, i) => (
              <li key={s.title} className="relative rounded-2xl border border-line bg-white p-6 shadow-card">
                <span className="inline-flex size-10 items-center justify-center rounded-full bg-brand font-heading text-sm font-semibold text-white">
                  {i + 1}
                </span>
                <h3 className="mt-5 text-lg font-semibold">{s.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed">{s.body}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Features */}
        <section id="features" aria-labelledby="features-title" className="border-t border-line">
          <div className="mx-auto max-w-6xl px-5 pt-20 sm:px-8 md:pt-28">
            <div className="mx-auto max-w-2xl text-center">
              <Eyebrow>Features</Eyebrow>
              <h2 id="features-title" className="mt-3 text-3xl font-semibold leading-tight sm:text-4xl">
                Everything you need for the first rounds of hiring
              </h2>
            </div>
            <div className="divide-y divide-line">
              <Feature
                eyebrow="AI resume screening"
                title="Rank every applicant against what the job really needs"
                body="PebbleSeek reads your job description and builds a weighted skills scorecard, from must-have skills to nice-to-haves. Every resume is scored against it, so you start with a ranked list instead of a pile."
                points={[
                  "Scorecard generated from the job description, and fully editable",
                  "Clear match scores showing which skills were found",
                  "Bulk scoring for every applicant in the pipeline",
                ]}
                visual={<ScorecardVisual />}
              />
              <Feature
                flip
                eyebrow="Custom hiring rounds"
                title="Your process, your stages, your emails"
                body="Set up the rounds each role needs, such as an AI interview, a coding round or a team interview, and move candidates through them with one click. Every round can send its own email from your templates."
                points={[
                  "Hiring rounds per organization, department and job",
                  "Email templates for confirmations, invites, reminders and rejections",
                  "Automatic interview reminders and scheduled rejection emails",
                ]}
                visual={<RoundsVisual />}
              />
              <Feature
                eyebrow="AI video interviews"
                title="A consistent first interview for every candidate"
                body="Candidates answer your questions on camera whenever they are ready. The AI listens, asks follow-up questions based on their answers, and scores every response, so every candidate gets the same fair interview."
                points={[
                  "Your own questions plus AI follow-ups that probe deeper",
                  "Recording, transcript and a score for every answer",
                  "Communication, technical and overall scores at a glance",
                ]}
                visual={<InterviewVisual />}
              />
              <Feature
                flip
                eyebrow="Coding assessments"
                title="See how candidates actually write code"
                body="Add a coding round to technical roles. Pick challenges from a ready-made library or write your own; candidates solve them in the browser and their code is checked against test cases automatically."
                points={[
                  "Challenge library plus your own custom challenges",
                  "Code-writing and code-understanding questions",
                  "Automatic test results next to the interview scores",
                ]}
                visual={<CodingVisual />}
              />
            </div>
          </div>
        </section>

        {/* Integrity (dark band) */}
        <section id="integrity" aria-labelledby="integrity-title" className="bg-night text-white/75">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 sm:px-8 md:grid-cols-2 md:gap-16 md:py-28">
            <div>
              <Eyebrow dark>Interview integrity</Eyebrow>
              <h2 id="integrity-title" className="mt-3 text-3xl font-semibold leading-tight text-white sm:text-4xl">
                Results you can trust, because the session is watched closely
              </h2>
              <p className="mt-5 text-lg leading-relaxed">
                Remote interviews only work if you can rely on them. PebbleSeek verifies who is taking the interview, keeps
                them in the session and records anything unusual, right next to the scores.
              </p>
              <ul className="mt-7 space-y-3 text-[15px]">
                <Check dark>Email verified with a one-time code before the interview starts</Check>
                <Check dark>Each session locked to a single device</Check>
                <Check dark>Fullscreen required, with tab switches and mic or camera interruptions recorded</Check>
                <Check dark>The interview ends automatically if the candidate stays away too long</Check>
              </ul>
              <TryButton tone="amber" className="mt-9" />
            </div>
            <div className="mx-auto w-full max-w-md">
              <ProctoringVisual />
            </div>
          </div>
        </section>

        {/* Teams */}
        <section aria-labelledby="teams-title" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-28">
          <div className="mx-auto max-w-2xl text-center">
            <Eyebrow>Built for teams</Eyebrow>
            <h2 id="teams-title" className="mt-3 text-3xl font-semibold leading-tight sm:text-4xl">
              One platform for every team that hires
            </h2>
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {[
              {
                t: "Departments",
                b: "Run hiring per department, each with its own jobs, hiring rounds and email templates.",
              },
              {
                t: "Permission groups",
                b: "Decide who can view candidates, edit jobs, score interviews or change settings.",
              },
              {
                t: "Try it as a candidate",
                b: "Run a mock interview with a resume you upload to see exactly what your candidates will experience.",
              },
            ].map((c) => (
              <div key={c.t} className="rounded-2xl border border-line bg-white p-7 shadow-card">
                <h3 className="text-lg font-semibold">{c.t}</h3>
                <p className="mt-2 leading-relaxed">{c.b}</p>
              </div>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" aria-labelledby="faq-title" className="border-t border-line bg-canvas">
          <div className="mx-auto max-w-3xl px-5 py-20 sm:px-8 md:py-28">
            <div className="text-center">
              <Eyebrow>FAQ</Eyebrow>
              <h2 id="faq-title" className="mt-3 text-3xl font-semibold leading-tight sm:text-4xl">
                Frequently asked questions
              </h2>
            </div>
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
          <div className="relative isolate mx-auto max-w-6xl overflow-hidden rounded-3xl bg-brand px-6 py-14 text-center sm:px-12 md:py-20">
            <div aria-hidden className="absolute -left-16 -top-20 -z-10 h-64 w-80 rotate-12 rounded-[45%] bg-white/10" />
            <div aria-hidden className="absolute -bottom-24 -right-10 -z-10 h-72 w-96 -rotate-6 rounded-[48%] bg-brand-700/60" />
            <h2 id="cta-title" className="mx-auto max-w-2xl text-3xl font-semibold leading-tight text-white sm:text-4xl">
              Spend your time on the shortlist, not the pile
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-white/80">
              Create a job, screen your applicants and send your first AI interview today.
            </p>
            <TryButton size="lg" tone="white" className="mt-8" />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
