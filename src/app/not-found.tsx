import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <>
      <Header />
      <main id="main" className="mx-auto flex max-w-3xl flex-col items-center px-5 py-28 text-center sm:px-8">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-subtle">404</p>
        <h1 className="mt-3 text-5xl sm:text-6xl">This page doesn&apos;t exist</h1>
        <p className="mt-4 text-lg">The link may be broken, or the page may have moved.</p>
        <Link href="/" className="mt-8 inline-flex h-11 items-center rounded-full bg-ink px-5 font-medium text-white hover:bg-black">
          Back to the home page
        </Link>
      </main>
      <Footer />
    </>
  );
}
