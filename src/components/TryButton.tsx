import { TRY_IT_URL } from "@/lib/site";

type Props = {
  size?: "sm" | "md" | "lg";
  /** "solid" = near-black on light pages, "white" on dark or blue surfaces, "ghost" = outlined secondary. */
  tone?: "solid" | "white" | "ghost";
  label?: string;
  href?: string;
  className?: string;
};

const SIZES = {
  sm: "h-9 px-4 text-sm",
  md: "h-11 px-5 text-[15px]",
  lg: "h-12 px-6 text-[15px]",
};
const TONES = {
  solid:
    "bg-ink text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.16),0_1px_2px_rgb(10_11_15/0.2),0_8px_20px_-8px_rgb(10_11_15/0.5)] hover:bg-[#1b1d24]",
  white: "bg-white text-ink shadow-[0_1px_2px_rgb(0_0_0/0.2)] hover:bg-white/90",
  ghost: "bg-white/70 text-ink ring-1 ring-line-strong backdrop-blur hover:bg-white",
};

/** The site's call to action: opens the product at ats.pebbleseek.com in the same tab. */
export function TryButton({ size = "md", tone = "solid", label = "Try it out", href = TRY_IT_URL, className = "" }: Props) {
  return (
    <a
      href={href}
      className={`group inline-flex items-center justify-center gap-2 rounded-full font-medium transition-colors ${SIZES[size]} ${TONES[tone]} ${className}`}
    >
      {label}
      <svg aria-hidden viewBox="0 0 20 20" className="size-4 transition-transform group-hover:translate-x-0.5" fill="none">
        <path d="M4 10h11m0 0-4.5-4.5M15 10l-4.5 4.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </a>
  );
}
