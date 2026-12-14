import Link from "next/link";
import { Logo } from "./Logo";
import { NAV } from "@/lib/nav";
import { TRY_IT_URL, COMPANY_NAME } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-line bg-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-subtle">
            AI resume screening, AI video interviews and coding assessments in one hiring platform.
          </p>
        </div>
        <nav aria-label="Product">
          <h2 className="text-sm font-semibold text-ink">Product</h2>
          <ul className="mt-4 space-y-3 text-sm">
            {NAV.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="text-subtle hover:text-brand">
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              <a href={TRY_IT_URL} className="font-medium text-brand hover:text-brand-600">
                Try it out
              </a>
            </li>
          </ul>
        </nav>
        <nav aria-label="Legal">
          <h2 className="text-sm font-semibold text-ink">Legal</h2>
          <ul className="mt-4 space-y-3 text-sm">
            <li>
              <Link href="/privacy/" className="text-subtle hover:text-brand">
                Privacy policy
              </Link>
            </li>
            <li>
              <Link href="/terms/" className="text-subtle hover:text-brand">
                Terms of service
              </Link>
            </li>
          </ul>
        </nav>
      </div>
      <div className="border-t border-line">
        <p className="mx-auto max-w-6xl px-5 py-6 text-xs text-subtle sm:px-8">
          © {new Date().getFullYear()} PebbleSeek by {COMPANY_NAME}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
