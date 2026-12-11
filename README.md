# XiroTV web

Website for [xirotv.co.uk](https://xirotv.co.uk): Next.js (App Router), React, TypeScript (strict) and CSS Modules.

Project rules, design system and workflow: see [CLAUDE.md](./CLAUDE.md).

## Development

```bash
npm install
npm run dev          # http://localhost:3000
npx tsc --noEmit     # type check
npm run lint         # ESLint
npm run build        # production build
```

Optional environment overrides (see `.env.example`): `NEXT_PUBLIC_TIDIO_KEY`, `NEXT_PUBLIC_WHATSAPP_NUMBER`.

The internal design-system preview is at `/design-preview` (not indexed, not in the sitemap).
