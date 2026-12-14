import type { NextConfig } from "next";

// Fully static marketing site: `next build` writes plain HTML/CSS/JS to `out/`,
// so it can be hosted on any static host.
const nextConfig: NextConfig = {
  output: "export",
  // `/privacy` is emitted as `/privacy/index.html`, which every static host serves.
  trailingSlash: true,
  // The default image optimizer needs a server; images are shipped pre-sized instead.
  images: { unoptimized: true },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  allowedDevOrigins: ['*'],
};

export default nextConfig;
