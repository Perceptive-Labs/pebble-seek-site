/** Site-wide constants: one place for the domain, product URL and shared copy. */

export const SITE_URL = "https://pebbleseek.com";
export const SITE_NAME = "PebbleSeek";
/** Subpath prefix when hosted under a GitHub Pages repo URL (empty locally and on custom domains). */
export const BASE_PATH = (process.env.NEXT_PUBLIC_BASE_PATH || "").replace(/\/+$/, "");

/** Prefix a root-relative public asset path (e.g. "/brand/logo-light.png") with BASE_PATH. */
export function assetPath(path: string): string {
  return `${BASE_PATH}${path.startsWith("/") ? path : `/${path}`}`;
}
/** The company behind PebbleSeek (same attribution as its sister product KhataClerk). Shown in the footer only. */
export const COMPANY_NAME = "Perceptive Labs";
export const COMPANY_LEGAL_NAME = "Perceptive Labs Private Limited";
export const COMPANY_URL = "https://perceptivelabs.in";

/** The product. Every "Try it out" button links here (same tab). */
const APP_URL = "https://ats.pebbleseek.com/";
/** `utm_source` tells sign-ups that came from this site apart from other traffic. */
export const TRY_IT_URL = `${APP_URL}?utm_source=pebbleseek.com`;

export const SITE_TITLE = "PebbleSeek: AI Resume Screening and AI Video Interviews";
export const SITE_DESCRIPTION =
  "PebbleSeek is an AI hiring platform that scores every resume against your job description, " +
  "runs proctored AI video interviews and coding assessments, and hands you a ranked shortlist with " +
  "scores, transcripts and recordings.";

export const SITE_KEYWORDS = [
  "AI resume screening",
  "AI video interview",
  "applicant tracking system",
  "ATS",
  "AI interviewer",
  "automated candidate screening",
  "coding assessment",
  "proctored online interview",
  "hiring software",
  "recruitment automation",
];
