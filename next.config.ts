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
  // Dev only: lets a phone load the dev server through an ngrok tunnel. A `*` matches exactly
  // one label of the hostname, so a bare '*' never matches `abc.ngrok-free.app`; `**.` does.
  // Also any device on the local network (opening the dev server via its 192.168.x.x / 10.x.x.x
  // address), so the page's scripts aren't blocked there either.
  allowedDevOrigins: [
    "**.ngrok-free.app",
    "**.ngrok-free.dev",
    "**.ngrok.app",
    "**.ngrok.io",
    "192.168.*.*",
    "10.*.*.*",
  ],
};

export default nextConfig;
