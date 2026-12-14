import { Header } from "./Header";
import { Footer } from "./Footer";

/** Layout for the legal pages. The text is a placeholder until the final policy is supplied. */
export function LegalPage({ title, updated, children }: { title: string; updated: string; children: React.ReactNode }) {
  return (
    <>
      <Header />
      <main id="main" className="mx-auto max-w-3xl px-5 py-16 sm:px-8 md:py-24">
        <h1 className="text-3xl font-semibold sm:text-4xl">{title}</h1>
        <p className="mt-3 text-sm text-subtle">Last updated: {updated}</p>
        <div
          role="note"
          className="mt-8 rounded-xl border border-warn/30 bg-warn-soft px-4 py-3 text-sm text-warn"
        >
          This page is a placeholder. The final text will be published here.
        </div>
        <div className="mt-10 space-y-6 leading-relaxed [&_h2]:mt-10 [&_h2]:text-xl [&_h2]:font-semibold">{children}</div>
      </main>
      <Footer />
    </>
  );
}
