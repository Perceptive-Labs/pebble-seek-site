import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

// Static export: generate this file once at build time.
export const dynamic = "force-static";

// Only indexable pages. Privacy and terms are added once their final text replaces the placeholders.
// A fixed date keeps the sitemap static; update it when the page content changes.
const LAST_MODIFIED = "2026-12-14";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: `${SITE_URL}/`, lastModified: LAST_MODIFIED, changeFrequency: "monthly", priority: 1 }];
}
