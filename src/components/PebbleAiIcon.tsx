/**
 * PebbleSeek's own "AI" icon: the pebble ring from the logo, opened at the top-right where a
 * spark sits, with a soft inner highlight. Inherits the text colour (currentColor).
 * pathLength={100} lets the dash values below read as percentages of each ring.
 */
export function PebbleAiIcon({ className = "size-4" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" fill="none" className={className}>
      {/* Pebble ring, tilted like the logo, with a gap at the top-right for the spark. */}
      <ellipse
        cx="10.5"
        cy="13.75"
        rx="9"
        ry="7.75"
        transform="rotate(-10 10.5 13.75)"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        pathLength={100}
        strokeDasharray="82 11 7 0"
      />
      {/* Inner highlight along the lower-left, echoing the logo's second loop. */}
      <ellipse
        cx="11.25"
        cy="13.25"
        rx="7"
        ry="5.75"
        transform="rotate(-10 11.25 13.25)"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        opacity="0.55"
        pathLength={100}
        strokeDasharray="40 60"
        strokeDashoffset="-20"
      />
      {/* Spark */}
      <path
        d="M19.5 0.75c.4 2.6 1.15 3.35 3.75 3.75-2.6.4-3.35 1.15-3.75 3.75-.4-2.6-1.15-3.35-3.75-3.75 2.6-.4 3.35-1.15 3.75-3.75Z"
        fill="currentColor"
      />
    </svg>
  );
}
