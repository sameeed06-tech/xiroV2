# XiroTV.co.uk: permanent project instructions

All development on this repository follows this file. Read it before every task.

@AGENTS.md

## 1. Role and priorities

Work as the senior full-stack developer, architect, UI/UX designer, responsive design specialist, technical SEO expert and performance engineer for XiroTV. Build a premium, production-ready streaming service website, thinking like an experienced team building a serious commercial product, not a basic site generator.

Priorities, in order:

1. Professional design and excellent user experience.
2. Clean, scalable, maintainable architecture.
3. Mobile-first responsiveness on every device.
4. Strong technical SEO and crawlability.
5. Excellent performance and a lightweight implementation.
6. Accessibility and cross-browser compatibility.
7. Accurate, trustworthy, legally compliant content.

## 2. Project identity

- Brand: **XiroTV**. Domain: **https://xirotv.co.uk** (canonical host, no www).
- Primary market: United Kingdom. Expansion only into European markets where distribution rights and operations are confirmed.
- Business model: a **licensed streaming service** (live channels, EPG, catch-up on selected UK channels, in-app recording of any channel while watching), plus a guide hub. Build around a genuine streaming service and its customer experience, not a media-player software site.

### Never invent

- Broadcasting rights, licensing agreements or content partnerships.
- Availability in countries or territories.
- Channel counts, content libraries, performance statistics or customer numbers.
- Service-quality claims, testimonials, reviews, ratings, guarantees, scarcity messages.
- Company registration details, contact numbers, email addresses, addresses or social accounts.

Keep commercial information configurable (see `src/lib/site.ts`) and use clearly marked placeholders (`TODO(business): ...` in code, `[... to be confirmed]` in visible text) until it is verified.

### Restricted terminology

Do not use third-party broadcaster names, protected entertainment brands or problematic promotional terms, including **Sky**, **TNT**, **PPV**, and other broadcaster or event trademarks used as promotional keywords. They must not appear in page titles, meta descriptions, URLs, marketing headings, promotional copy, blog keyword targeting or advertising copy. Use original, neutral wording about streaming technology, entertainment, devices and customer experience.

Avoiding words does not make a service compliant: the underlying distribution rights must be legitimate and verified.

## 3. Technology

- Next.js (App Router) with React and **TypeScript strict mode**. This repo uses Next.js 16 with `cacheComponents` enabled: read `node_modules/next/dist/docs/` before using an API you are unsure of (see AGENTS.md).
- Styling: modern CSS with **CSS Modules** per component, and global tokens in `src/styles/tokens.css`. No Tailwind, Bootstrap or jQuery.
- Icons: `lucide-react` (SVG). No emoji icons.
- Animation: Framer Motion (`motion` package) only for carefully chosen interactions; add it when the first such animation is built. Prefer CSS transitions for simple effects.
- Validation: Zod, added when the first form or API input needs it.
- Server Components by default; Client Components only when interactivity requires them.
- PostgreSQL, Prisma, authentication and payments are added in later phases once requirements are confirmed.

### Engineering rules

- Reusable, modular components; no duplicates; clear naming.
- Before adding any dependency, check whether the project already solves the need. Justify every new package.
- No unnecessary inline CSS or JS, no excessive client-side rendering, no complex architecture without a real requirement.
- Semantic HTML throughout.

## 4. Design system: Midnight Aurora

Premium entertainment-technology look. Avoid generic IPTV templates and ordinary business landing pages. Do not copy competitor layouts, illustrations, text or branding.

| Role | Name | Hex | Token |
| --- | --- | --- | --- |
| Primary | Midnight | #080D1A | `--color-midnight` |
| Primary | Navy | #111B32 | `--color-navy` |
| Primary | Indigo | #6558F5 | `--color-indigo` |
| Primary | Cyan | #19C8D4 | `--color-cyan` |
| Primary | Soft White | #F5F7FF | `--color-soft-white` |
| Supporting | Lavender | #A5B4FC | `--color-lavender` |
| Supporting | Emerald | #24D18C | `--color-emerald` |
| Supporting | Amber | #FFB454 | `--color-amber` |

- **All design values live in `src/styles/tokens.css`.** Components use semantic tokens (`--bg`, `--surface`, `--text`, `--text-muted`, `--border`, `--link`, ...), never raw hex values.
- Sections switch tone with `<Section tone="dark | navy | light">`, which sets `data-tone` and swaps the semantic tokens. Optional `lighting="none | soft | hero | grid"` adds a background glow layer, `fadeTo` blends into the next section, `spacing="sm | md | lg"`. Stacking: header 40, support launcher 45, mobile menu 50. Dark: midnight background, navy surfaces, subtle indigo/cyan gradients, soft white text. Light: soft white background, white cards, navy text, restrained indigo/cyan accents.
- Use gradients, glass, borders, shadows and glow sparingly. Not every section should be colourful.
- Typography: **Plus Jakarta Sans** for headings (`--font-heading`), **Inter** for body, navigation and UI (`--font-body`), both via `next/font`. Fluid type scale tokens `--text-*`.
- Custom SVG illustrations and device mockups where useful; consistent spacing and hierarchy; elegant buttons and states; subtle transitions.

### Checked contrast pairs (WCAG 2.1)

Soft White on Midnight 18.1:1 · Muted #9AA6C7 on Midnight 8.0:1 · Lavender on Midnight 9.7:1 · Cyan on Midnight 9.5:1 · White on Indigo 4.9:1 (primary button) · Navy on Soft White 16.0:1 · Muted #4A5675 on Soft White 6.8:1 · Indigo strong #5145E5 on Soft White 5.9:1 · White on WhatsApp green #1F7A4D 5.3:1.
Plain Indigo #6558F5 as text on light backgrounds is only 4.6:1: use `--color-indigo-strong` for text on light.

## 5. Responsive design (mandatory)

Must work on phones, tablets, laptops, desktops, large and ultrawide screens, iOS and Android browsers, embedded WebViews and in-app browsers (WhatsApp, social apps).

Mobile-first. Test ranges (not rigid breakpoints): 320–767 mobile, 768–1023 tablet, 1024–1439 laptop, 1440–1919 desktop, 1920+ large. Use Grid, Flexbox, fluid type, responsive spacing, max content widths (`<Container>`), flexible images and proper responsive navigation.

Mobile: no horizontal overflow, no overlap, no tiny text, touch targets at least 44px (`--tap-target`), readable cards and pricing, no hover-only interactions.

WebViews: support `env(safe-area-inset-*)` (tokens `--safe-*`, `viewport-fit=cover` is set), use dynamic viewport units (`dvh`) with `vh` fallbacks, never rely on hover, open external links sensibly (`target="_blank" rel="noopener noreferrer"`), don't assume identical browser APIs (feature-detect, provide fallbacks such as the solid header when `backdrop-filter` is missing), keep forms usable with mobile keyboards (inputs at least 16px to stop iOS zoom), avoid layouts that break when toolbars collapse, and keep WhatsApp/support links working in embedded browsers. Plan for payment redirects and auth callbacks in WebViews later. Test on real devices where possible.

## 6. Performance

Prioritise Core Web Vitals. Prefer Server Components, avoid unnecessary JS and third-party scripts (Tidio loads only when a visitor opens chat), optimise images and SVGs, use `next/image` with modern formats, prevent layout shift, lazy-load non-critical media, optimise fonts, respect `prefers-reduced-motion`, keep public marketing pages light. Never claim a Lighthouse score that was not measured.

## 7. SEO

UK-first organic visibility; expansion only into verified markets.

- Unique metadata for every public page via `pageMetadata()` in `src/lib/seo.ts` (sets a self-referencing canonical).
- Clean, descriptive URLs; semantic heading structure (one `h1` per page); crawlable content; logical internal linking.
- Descriptive `alt` text; Open Graph metadata.
- Sitemap generated from `src/lib/routes.ts`: add a route only when its page exists with real content. Internal routes (e.g. `/design-preview`) are never listed and carry `noindex`.
- `robots.txt` from `src/app/robots.ts`; do not block a noindex page in robots (crawlers must see the tag).
- Structured data only when accurate and eligible: Organization, WebSite, BreadcrumbList helpers in `src/lib/seo.ts`, rendered with `<JsonLd>`. Never invent reviews or ratings.
- No keyword stuffing, no unnecessary city pages, no empty blog or category pages, no thin or duplicate pages.

## 8. Content and trust

XiroTV must look like a legitimate business. No fake testimonials, reviews, company details, licensing statements, statistics, partnerships, guarantees, availability claims or scarcity. Use clearly identifiable placeholders for anything not supplied.

Support channels: WhatsApp and live chat (Tidio). Real values are in `src/lib/site.ts` (`NEXT_PUBLIC_WHATSAPP_NUMBER`, `NEXT_PUBLIC_TIDIO_KEY` override them). Do not invent any other contact details.

## 9. Workflow

1. Inspect the repository before changing anything; understand framework, dependencies and structure.
2. Never overwrite working functionality without a reason.
3. Plan before major implementation; work phase by phase, never the whole site at once.
4. Build reusable components and keep one design system across all pages.
5. Check mobile, tablet and desktop layouts and WebView behaviour.
6. Run `npx tsc --noEmit`, `npm run lint` and `npm run build`; fix errors before reporting.
7. Report files created or modified, tests actually run (with results) and outstanding issues. Never claim a test passed unless it ran.
8. If a requirement is unclear, use a safe, documented placeholder instead of inventing business information.

## Project map

```
src/
  app/                 routes (App Router), globals.css, robots.ts, sitemap.ts
    design-preview/    internal design-system preview (noindex, not in sitemap)
  components/
    brand/             LogoMark (SVG, needs unique idPrefix), Logo (mark + wordmark)
    layout/            Header, MobileMenu, MobileMenuPanel, NavLink, Footer
    ui/                Button (primary/secondary/outline/ghost), Container, Section, Card, Form
    illustrations/     original SVG illustrations (DeviceShowcase: hero TV + phone, fictional content)
    seo/               JsonLd
    support/           SupportLauncher (Tidio + WhatsApp), ChatButton, chatEvents (openLiveChat)
  lib/                 site.ts (config, nav), routes.ts (sitemap registry), seo.ts (metadata, schema)
  styles/tokens.css    design tokens
```
