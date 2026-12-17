import Link from "next/link";
import { Logo } from "./Logo";
import { NAV } from "@/lib/nav";
import { COMPANY_LEGAL_NAME, COMPANY_NAME, COMPANY_URL, TRY_IT_URL } from "@/lib/site";

/** Inline flag: the 🇮🇳 emoji shows as the letters "IN" on Windows, which has no flag emojis. */
function IndiaFlag() {
  return (
    <svg role="img" aria-label="Indian flag" viewBox="0 0 18 12" className="h-3 w-[18px] rounded-[2px]">
      <rect width="18" height="4" fill="#FF9933" />
      <rect y="4" width="18" height="4" fill="#FFFFFF" />
      <rect y="8" width="18" height="4" fill="#138808" />
      <circle cx="9" cy="6" r="1.5" fill="none" stroke="#000080" strokeWidth="0.5" />
    </svg>
  );
}

const LINK = "text-white/60 transition-colors hover:text-white";

export function Footer() {
  return (
    <footer className="bg-night text-white/60">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
        <div>
          <Logo white />
          <p className="mt-4 max-w-xs text-sm leading-relaxed">
            The whole hire in one place: applicant tracking, custom hiring rounds, AI interviews and coding rounds.
          </p>
          <p className="mt-4 text-sm text-white/80">A product by {COMPANY_LEGAL_NAME}</p>
        </div>
        <nav aria-label="Product">
          <h2 className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-white/45">Product</h2>
          <ul className="mt-4 space-y-3 text-sm">
            {NAV.map((item) => (
              <li key={item.href}>
                <a href={item.href} className={LINK}>
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              <a href={TRY_IT_URL} className="font-semibold text-brand-300 hover:text-white">
                Try it out
              </a>
            </li>
          </ul>
        </nav>
        <nav aria-label="Company">
          <h2 className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-white/45">Company</h2>
          <ul className="mt-4 space-y-3 text-sm">
            <li>
              <a href={COMPANY_URL} className={LINK}>
                About {COMPANY_NAME}
              </a>
            </li>
          </ul>
        </nav>
        <nav aria-label="Legal">
          <h2 className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-white/45">Legal</h2>
          <ul className="mt-4 space-y-3 text-sm">
            <li>
              <Link href="/privacy/" className={LINK}>
                Privacy policy
              </Link>
            </li>
            <li>
              <Link href="/terms/" className={LINK}>
                Terms of service
              </Link>
            </li>
          </ul>
        </nav>
      </div>
      <div className="border-t border-night-line">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-6 text-xs sm:px-8">
          <p>
            © {new Date().getFullYear()} {COMPANY_LEGAL_NAME}. All rights reserved.
          </p>
          <p className="flex items-center gap-2">
            Made in India
            <IndiaFlag />
          </p>
        </div>
      </div>
    </footer>
  );
}
