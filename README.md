# Xirotv web

Marketing site, guide hub and account area for xirotv.co.uk, built with Next.js (App Router), TypeScript and Tailwind CSS.

The plan this build follows (sitemap, templates, SEO, design) is in the project's "Xirotv website analysis and plan" doc.

## Getting started

```bash
npm install
cp .env.example .env.local   # add Tidio key and WhatsApp number
npm run dev
```

## Design tokens

The "Midnight Pitch" palette lives in `src/app/globals.css` and is exposed as Tailwind colours:
`bg`, `surface`, `surface-2`, `border`, `primary`, `primary-glow` (decorative only), `accent`, `text`, `muted`, `live`.
Fonts: Sora for headings (`font-display`), Inter for body text.

## Support

`SupportLauncher` shows WhatsApp and Tidio live chat. The Tidio script loads only after a visitor opens chat,
so it never affects page speed.
