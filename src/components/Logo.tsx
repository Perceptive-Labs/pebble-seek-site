import Link from "next/link";
import { COMPANY_NAME } from "@/lib/site";

/** The PebbleSeek wordmark (logo PNG is 215x50) with a small "by PerceptiveLabs" byline. */
export function Logo({ dark = false, className = "" }: { dark?: boolean; className?: string }) {
  return (
    <Link href="/" aria-label={`PebbleSeek by ${COMPANY_NAME}, home`} className={`inline-flex items-end gap-2 ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element -- static export ships images as-is */}
      <img
        src={dark ? "/brand/logo-dark.png" : "/brand/logo-light.png"}
        alt=""
        width={215}
        height={50}
        className="h-8 w-auto"
      />
      <span className={`mb-0.5 whitespace-nowrap text-xs font-medium ${dark ? "text-white/60" : "text-subtle"}`}>
        by {COMPANY_NAME}
      </span>
    </Link>
  );
}
