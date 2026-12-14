import { TRY_IT_URL } from "@/lib/site";

type Props = {
  size?: "sm" | "md" | "lg";
  /** "solid" on light backgrounds, "amber" on the dark product band, "white" on brand blue. */
  tone?: "solid" | "amber" | "white";
  className?: string;
};

const SIZES = {
  sm: "h-9 px-4 text-sm",
  md: "h-11 px-5 text-[15px]",
  lg: "h-12 px-6 text-base",
};
const TONES = {
  solid: "bg-brand text-white hover:bg-brand-600 shadow-[0_8px_20px_-8px_rgb(0_74_173/0.6)]",
  amber: "bg-amber text-night hover:bg-amber-600",
  white: "bg-white text-brand hover:bg-brand-50",
};

/** The site's one call to action: opens the product at ats.pebbleseek.com in the same tab. */
export function TryButton({ size = "md", tone = "solid", className = "" }: Props) {
  return (
    <a
      href={TRY_IT_URL}
      className={`group inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-colors ${SIZES[size]} ${TONES[tone]} ${className}`}
    >
      Try it out
      <svg aria-hidden viewBox="0 0 20 20" className="size-4 transition-transform group-hover:translate-x-0.5" fill="none">
        <path d="M4 10h11m0 0-4.5-4.5M15 10l-4.5 4.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </a>
  );
}
