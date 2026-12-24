import Link from "next/link";
import { assetPath } from "@/lib/site";

/** The PebbleSeek wordmark (logo PNG is 215x50). `white` renders it all-white for dark backgrounds. */
export function Logo({ white = false, className = "" }: { white?: boolean; className?: string }) {
  return (
    <Link href="/" aria-label="PebbleSeek home" className={`inline-flex items-center ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element -- static export ships images as-is */}
      <img
        src={assetPath("/brand/logo-light.png")}
        alt="PebbleSeek"
        width={215}
        height={50}
        className={`h-8 w-auto ${white ? "brightness-0 invert" : ""}`}
      />
    </Link>
  );
}
