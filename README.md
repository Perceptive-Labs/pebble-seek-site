# pebble-seek-site

Marketing site for [PebbleSeek](https://pebbleseek.com). Next.js (App Router), TypeScript and Tailwind CSS,
exported as a fully static site.

## Commands

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # static site written to out/
npm run lint
```

## Deploying

`npm run build` writes plain HTML, CSS, JS and images to `out/`. Upload that folder to any static host
(GitHub Pages, Cloud Storage, Firebase Hosting, Netlify, …) and point `pebbleseek.com` at it.
Pages are emitted as `/privacy/index.html` and so on (`trailingSlash: true`), and `404.html` is the not-found page.

## Where things are

| What | File |
| --- | --- |
| Domain, product link ("Try it out"), title, description, keywords | `src/lib/site.ts` |
| Home page sections and structured data (JSON-LD) | `src/app/page.tsx` |
| FAQ text (also used for FAQPage structured data) | `src/lib/faq.ts` |
| Product illustrations | `src/components/Visuals.tsx` |
| Brand colours and fonts | `src/app/globals.css`, `src/app/layout.tsx` |
| Privacy policy / terms (placeholders, not indexed) | `src/app/privacy/page.tsx`, `src/app/terms/page.tsx` |
| sitemap.xml, robots.txt, web manifest | `src/app/sitemap.ts`, `robots.ts`, `manifest.ts` |
| Social preview image, iPhone icon | `src/app/og-image.png/route.tsx`, `src/app/apple-touch-icon.png/route.tsx` |

## Before launch

- Replace the privacy and terms placeholders, then remove their `robots: { index: false }` and add them to `sitemap.ts`.
- Update `LAST_MODIFIED` in `sitemap.ts` when the content changes.
- A higher-resolution logo would allow a sharper favicon (the current mark is 56×56).
