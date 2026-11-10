# gadzama.com

Official site of Chief Joe-Kyari Gadzama, OFR, SAN. Next.js static export
(`output: "export"`) served by Apache on DirectAdmin (`gadzamac`,
`~/domains/gadzama.com/public_html`).

## Build

```bash
npm install
npm run build      # runs `npm run images` first, then `next build --webpack` -> out/
```

- `npm run images` (scripts/optimize-images.mjs) converts `assets/images/**`
  into hashed WebP variants in `public/images/opt/` plus
  `src/content/image-manifest.json`. Both are generated (gitignored). Render
  images with `src/components/Img.tsx`, passing the original path
  (e.g. `/images/gallery/g1-blue-suit.jpg`).
- Theme: light/dark tokens live in `src/app/globals.css`; the pre-paint script
  is in `src/app/layout.tsx`. Use `text-accent-deep` for gold text (AA on every
  surface) and `text-accent` only on navy panels or for decoration.
- Socials: accounts are in `src/content/site.ts`. Add Instagram post URLs to
  `instagramPostUrls` to show post embeds on `/socials`.

## Server-side files

- `public/newsletter.php` and `public/contact.php` (the `api/` copies only
  delegate to them). Subscribers are stored outside the web root in
  `~/gadzama-private/subscribers.csv`.
- `public/.htaccess` (caching, compression, deny rules, security headers).

## Deploy

Diff `out/` against the live folder, back up `public_html`, ship `out/` as one
tarball, verify its sha256 on the server, extract to a staging folder and copy
over `public_html` (never delete server-only files such as old images,
`downloads/` or `cgi-bin/`).
