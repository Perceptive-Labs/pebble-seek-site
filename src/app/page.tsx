import { ArrowRight } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileCta } from "@/components/MobileCta";
import { PebbleAiIcon } from "@/components/PebbleAiIcon";
import { TryButton } from "@/components/TryButton";
import { ScrollStory } from "@/components/ScrollStory";
import { Convergence, WholeHire } from "@/components/Lifecycle";
import { FollowUps } from "@/components/FollowUps";
import { HeroGlow } from "@/components/HeroGlow";
import {
  Bento,
  CANDIDATE_CHAPTERS,
  CapabilityStrip,
  GlassIcon,
  HeroVisual,
  INTEGRITY_POINTS,
  IntegrityPanel,
  Languages,
  RECRUITER_CHAPTERS,
  TryRoles,
} from "@/components/sections";
import { Eyebrow, SectionHeading } from "@/components/ui";
import { FAQ } from "@/lib/faq";
import { COMPANY_LEGAL_NAME, COMPANY_URL, SITE_DESCRIPTION, SITE_NAME, SITE_URL, TRY_IT_URL } from "@/lib/site";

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
        "Skills scorecard generated from the job description",
        "AI resume scoring and ranking",
        "Applicant tracking across custom hiring rounds",
        "Email templates and automatic reminders for every round",
        "AI video interviews with role-specific follow-up questions",
        "Coding rounds in many programming languages with automatic test cases",
        "Interview proctoring and integrity reports",
        "Recordings, transcripts and per-question scores",
        "Departments and permission groups",
        "Mock interviews",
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
          <div aria-hidden className="dot-grid absolute inset-0 -z-10 [mask-image:radial-gradient(70%_60%_at_50%_0%,#000,transparent)]" />
          <HeroGlow />
          <div className="mx-auto max-w-6xl px-5 pb-28 pt-16 sm:px-8 md:pt-24">
            <div className="mx-auto max-w-4xl text-center">
              <p data-reveal className="inline-flex items-center gap-2 rounded-full border border-line bg-white/80 py-1 pl-1.5 pr-3.5 text-[13px] text-body shadow-card backdrop-blur">
                <span className="inline-flex size-6 items-center justify-center rounded-full bg-ink text-white">
                  <PebbleAiIcon className="size-3.5" />
                </span>
                Applicant tracking + AI interviews, in one place
              </p>
              <h1 data-reveal className="mt-7 font-display text-[3.4rem] font-normal leading-[0.98] tracking-[-0.03em] text-ink sm:text-7xl lg:text-[5.6rem]">
                Interview every applicant.
                <br />
                <em className="text-glow italic">Meet only the best.</em>
              </h1>
              <p data-reveal className="mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-subtle sm:text-xl">
                PebbleSeek runs your whole hire, from opening the role to filling it. It ranks every resume, runs AI interviews
                and coding rounds that go deep for the role, and tracks every candidate through your own hiring rounds.
              </p>
              <div data-reveal className="mt-9 flex flex-wrap items-center justify-center gap-3">
                <TryButton size="lg" />
                <TryButton size="lg" tone="ghost" href="#try" label="Try a mock interview" />
              </div>
            </div>
            <div data-reveal className="mx-auto mt-16 max-w-5xl md:mt-20">
              <HeroVisual />
            </div>
          </div>
        </section>

        <CapabilityStrip />

        {/* Convergence: six tools become one */}
        <section aria-labelledby="converge-title" className="px-5 pb-12 pt-28 sm:px-8 md:pt-36">
          <SectionHeading
            id="converge-title"
            eyebrow="The problem"
            title="Six tools, one hire."
            accent="Or just one."
            sub="Spreadsheets, calendars, inboxes, an interview tool, a coding test site and a pile of notes. PebbleSeek replaces the whole stack with one pipeline."
          />
          <div className="mt-16">
            <Convergence />
          </div>
        </section>

        <WholeHire />

        {/* Recruiter story */}
        <section id="product" aria-labelledby="product-title" className="scroll-mt-16 border-t border-line bg-canvas">
          <div className="mx-auto max-w-6xl px-5 pt-24 sm:px-8 md:pt-32">
            <SectionHeading
              id="product-title"
              eyebrow="For recruiters"
              title="Your whole pipeline,"
              accent="on one screen."
              sub="From the job description to the offer. Every round, every candidate and every decision lives in the same place."
              align="left"
            />
          </div>
          <div className="mx-auto max-w-6xl px-5 pb-16 sm:px-8 md:pb-24">
            <ScrollStory chapters={RECRUITER_CHAPTERS} />
          </div>
        </section>

        {/* Follow-ups */}
        <section id="interview" aria-labelledby="interview-title" className="scroll-mt-16">
          <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 md:py-32">
            <SectionHeading
              id="interview-title"
              eyebrow="The AI interview"
              title="It doesn’t stop at"
              accent="the first answer."
              sub="You write the questions and decide where each topic starts. The AI listens, then follows up on what the candidate actually said: first how they did it, then the trade-offs, using your job description."
            />
            <div className="mt-16">
              <FollowUps />
            </div>
          </div>
        </section>

        {/* Candidate story + languages + integrity: one dark band */}
        <div className="bg-night text-white/70">
          <section id="candidates" aria-labelledby="candidates-title" className="relative isolate scroll-mt-16 overflow-x-clip">
            <div aria-hidden className="absolute left-1/2 top-0 -z-10 h-[30rem] w-[70rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(37_99_235/0.22),transparent)]" />
            <div className="mx-auto max-w-6xl px-5 pt-24 sm:px-8 md:pt-32">
              <SectionHeading
                id="candidates-title"
                eyebrow="For candidates"
                title="An interview they can take"
                accent="at midnight."
                sub="No scheduling, no app to install. A calm, focused room that works in the browser, with a real conversation and a real editor."
                dark
                align="left"
              />
            </div>
            <div className="mx-auto max-w-6xl px-5 pb-20 sm:px-8">
              <ScrollStory chapters={CANDIDATE_CHAPTERS} dark />
            </div>
          </section>

          <section aria-labelledby="languages-title">
            <Languages />
          </section>

          <section id="integrity" aria-labelledby="integrity-title" className="scroll-mt-16 border-t border-white/10">
            <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 py-24 sm:px-8 md:grid-cols-2 md:py-32">
              <div>
                <Eyebrow dark>Integrity</Eyebrow>
                <h2 id="integrity-title" className="mt-5 text-[2.6rem] leading-[1.02] text-white sm:text-6xl">
                  Proctored. <em className="italic text-brand-300">Quietly.</em>
                </h2>
                <p className="mt-5 max-w-md text-lg text-white/60">
                  Every session is verified and watched, and anything unusual lands in a report next to the scores. You decide what it means.
                </p>
                <ul className="mt-10 grid gap-x-8 gap-y-9 sm:grid-cols-2">
                  {INTEGRITY_POINTS.map(({ icon, badge, title, text }) => (
                    <li key={title}>
                      <GlassIcon icon={icon} badge={badge} />
                      <h3 className="mt-5 text-base text-white">{title}</h3>
                      <p className="mt-1 text-[14.5px] text-white/55">{text}</p>
                    </li>
                  ))}
                </ul>
              </div>
              <div data-reveal>
                <IntegrityPanel />
              </div>
            </div>
          </section>
        </div>

        {/* Bento */}
        <section aria-labelledby="more-title" className="bg-canvas">
          <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 md:py-32">
            <SectionHeading
              id="more-title"
              eyebrow="Built for teams"
              title="Everything a hiring team"
              accent="used to chase."
              sub="The admin that used to live in spreadsheets and inboxes, handled for you."
            />
            <div className="mt-14">
              <Bento />
            </div>
          </div>
        </section>

        {/* Try a mock interview */}
        <section id="try" aria-labelledby="try-title" className="scroll-mt-16">
          <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 md:py-32">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <SectionHeading
                id="try-title"
                eyebrow="Try it yourself"
                title="Sit the interview"
                accent="before they do."
                sub="Pick a role and take a mock interview with your own resume. It takes a few minutes."
                align="left"
              />
            </div>
            <div className="mt-12">
              <TryRoles />
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" aria-labelledby="faq-title" className="scroll-mt-16 border-t border-line">
          <div className="mx-auto grid max-w-6xl gap-12 px-5 py-24 sm:px-8 md:grid-cols-[0.8fr_1.2fr] md:py-32">
            <div>
              <Eyebrow>FAQ</Eyebrow>
              <h2 id="faq-title" className="mt-5 text-[2.6rem] leading-[1.02] sm:text-6xl">
                Questions, <em className="text-glow italic">answered.</em>
              </h2>
            </div>
            <div className="divide-y divide-line border-y border-line">
              {FAQ.map((item) => (
                <details key={item.q} className="group py-6 [&_summary::-webkit-details-marker]:hidden">
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-6">
                    <h3 className="text-[17px] font-medium text-ink">{item.q}</h3>
                    <span aria-hidden className="mt-1 font-mono text-lg leading-none text-faint transition-transform duration-300 group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 max-w-xl leading-relaxed text-subtle">{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA, flowing into the footer */}
        <section aria-labelledby="cta-title" className="grain relative isolate overflow-hidden rounded-t-[2.5rem] bg-night px-5 pt-28 text-center sm:px-8 md:pt-36">
          <div aria-hidden className="dot-grid-dark absolute inset-0 -z-10 opacity-40 [mask-image:radial-gradient(60%_60%_at_50%_40%,#000,transparent)]" />
          <div aria-hidden className="absolute left-1/2 top-[45%] -z-10 h-[34rem] w-[52rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(37_99_235/0.4),transparent)]" />
          <span aria-hidden className="mx-auto inline-flex size-14 items-center justify-center rounded-2xl bg-white/5 text-white ring-1 ring-white/15 backdrop-blur">
            <PebbleAiIcon className="size-7" />
          </span>
          <h2 id="cta-title" className="mx-auto mt-8 max-w-3xl text-[2.8rem] leading-[1] text-white sm:text-7xl">
            Your best candidate is already <em className="italic text-brand-300">in the pile.</em>
          </h2>
          <p className="mx-auto mt-6 max-w-lg text-lg text-white/60">Stop reading resumes at midnight. Let PebbleSeek interview everyone and bring you the few worth meeting.</p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4 pb-28 md:pb-36">
            <TryButton size="lg" tone="white" />
            <a href="#try" className="inline-flex items-center gap-1.5 text-[15px] text-white/70 hover:text-white">
              Try a mock interview first <ArrowRight aria-hidden className="size-4" />
            </a>
          </div>
        </section>
      </main>
      <Footer />
      <MobileCta />
      <div aria-hidden className="h-[68px] bg-night md:hidden" />
    </>
  );
}
