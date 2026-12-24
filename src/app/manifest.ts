import type { MetadataRoute } from "next";
import { assetPath, SITE_DESCRIPTION, SITE_NAME } from "@/lib/site";

// Static export: generate this file once at build time.
export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE_NAME,
    short_name: SITE_NAME,
    description: SITE_DESCRIPTION,
    start_url: assetPath("/"),
    display: "browser",
    background_color: "#ffffff",
    theme_color: "#004aad",
    icons: [
      { src: assetPath("/icon.png"), sizes: "56x56", type: "image/png" },
      { src: assetPath("/apple-touch-icon.png"), sizes: "180x180", type: "image/png" },
    ],
  };
}
