import type { ReactNode } from "react";
import { ArrowRight, Check as CheckIcon, MonitorSmartphone, PlayCircle, Sparkles, X } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { LogoMark } from "@/components/brand/LogoMark";
import { MobileMenuPanel } from "@/components/layout/MobileMenuPanel";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Check, Select, TextArea, TextInput } from "@/components/ui/Form";
import { Section } from "@/components/ui/Section";
import { pageMetadata } from "@/lib/seo";
import { primaryCta, primaryNav } from "@/lib/site";
import styles from "./page.module.css";

// Internal development page: never linked publicly, never in the sitemap, always noindex.
export const metadata = pageMetadata({
  title: "Design system (internal)",
  description: "Internal preview of the XiroTV design system.",
  path: "/design-preview",
  noIndex: true,
});

const toc = [
  ["colours", "Colour"],
  ["typography", "Typography"],
  ["buttons", "Buttons"],
  ["surfaces", "Surfaces"],
  ["cards", "Cards"],
  ["depth", "Borders and shadows"],
  ["forms", "Forms"],
  ["spacing", "Spacing"],
  ["layout", "Responsive layout"],
  ["navigation", "Navigation and footer"],
  ["brand", "Logo"],
] as const;

const primary = [
  { name: "Midnight", token: "--color-midnight", hex: "#080D1A", note: "Page background" },
  { name: "Navy", token: "--color-navy", hex: "#111B32", note: "Surfaces" },
  { name: "Indigo", token: "--color-indigo", hex: "#6558F5", note: "Primary action" },
  { name: "Cyan", token: "--color-cyan", hex: "#19C8D4", note: "Accent light" },
  { name: "Soft White", token: "--color-soft-white", hex: "#F5F7FF", note: "Text, light sections" },
];
const supporting = [
  { name: "Lavender", token: "--color-lavender", hex: "#A5B4FC", note: "Labels, links on dark" },
  { name: "Emerald", token: "--color-emerald", hex: "#24D18C", note: "Success" },
  { name: "Amber", token: "--color-amber", hex: "#FFB454", note: "Warning, placeholders" },
];
const typeScale = [
  ["Display", "--text-display", "44 → 84px"],
  ["H1", "--text-h1", "36 → 64px"],
  ["H2", "--text-h2", "30 → 44px"],
  ["H3", "--text-h3", "24 → 32px"],
  ["H4", "--text-h4", "20 → 24px"],
  ["Large", "--text-lg", "17 → 19px"],
  ["Body", "--text-base", "16px"],
  ["Small", "--text-sm", "14px"],
  ["Caption", "--text-xs", "12px"],
];
const states = ["default", "hover", "focus", "disabled"] as const;
const spacing = ["--space-1", "--space-2", "--space-3", "--space-4", "--space-6", "--space-8", "--space-12", "--space-16", "--space-24"];
const radii = ["--radius-xs", "--radius-sm", "--radius-md", "--radius-lg", "--radius-xl", "--radius-pill"];
const shadows = ["--shadow-sm", "--shadow-md", "--shadow-lg", "--shadow-glow"];

function Heading({ id, eyebrow, title, children }: { id: string; eyebrow: string; title: string; children?: ReactNode }) {
  return (
    <header className={styles.heading}>
      <p className={styles.eyebrow}>{eyebrow}</p>
      <h2 id={id}>{title}</h2>
      {children && <p className={styles.intro}>{children}</p>}
    </header>
  );
}

function Swatch({ name, token, hex, note }: { name: string; token: string; hex: string; note: string }) {
  return (
    <li className={styles.swatch}>
      <span className={styles.chip} style={{ background: `var(${token})` }} />
      <span className={styles.swatchBody}>
        <span className={styles.swatchName}>{name}</span>
        <span className={styles.muted}>{note}</span>
        <code className={styles.code}>
          {hex} · {token}
        </code>
      </span>
    </li>
  );
}

function ButtonMatrix() {
  return (
    <div className={styles.matrixWrap}>
      <table className={styles.matrix}>
        <caption className="visually-hidden">Button variants by state</caption>
        <thead>
          <tr>
            <th scope="col">Variant</th>
            {states.map((s) => (
              <th key={s} scope="col">
                {s}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {(["primary", "secondary", "outline", "ghost"] as const).map((v) => (
            <tr key={v}>
              <th scope="row">{v}</th>
              {states.map((s) => (
                <td key={s}>
                  <Button variant={v} data-state={s === "default" ? undefined : s} tabIndex={-1} aria-hidden="true">
                    {s === "default" ? "Button" : s[0].toUpperCase() + s.slice(1)}
                  </Button>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function CardSet() {
  const cards = [
    { variant: "surface", icon: PlayCircle, title: "Surface", text: "Default panel for grouped content." },
    { variant: "raised", icon: MonitorSmartphone, title: "Raised", text: "Stronger border and shadow for emphasis." },
    { variant: "glass", icon: Sparkles, title: "Glass", text: "Translucent, for use over lighting only." },
    { variant: "feature", icon: CheckIcon, title: "Feature", text: "Gradient hairline border for highlights." },
    { variant: "outline", icon: ArrowRight, title: "Outline", text: "Border only, the lightest grouping." },
  ] as const;
  return (
    <div className={styles.cardGrid}>
      {cards.map((c) => (
        <Card key={c.variant} variant={c.variant} interactive>
          <span className={styles.cardIcon}>
            <c.icon size={22} aria-hidden="true" />
          </span>
          <h3 className={styles.cardTitle}>{c.title}</h3>
          <p className={styles.muted}>{c.text}</p>
        </Card>
      ))}
    </div>
  );
}

function FormSample({ prefix }: { prefix: string }) {
  return (
    <form className={styles.form} aria-label={`Sample form (${prefix})`}>
      <TextInput id={`${prefix}-name`} label="Full name" placeholder="Jane Smith" autoComplete="name" />
      <TextInput
        id={`${prefix}-email`}
        label="Email address"
        type="email"
        placeholder="jane@example.com"
        hint="We only use this to reply to you."
        autoComplete="email"
      />
      <TextInput id={`${prefix}-err`} label="Postcode" defaultValue="ABC" error="Enter a valid UK postcode." />
      <Select
        id={`${prefix}-device`}
        label="Main device"
        placeholder="Choose a device"
        options={[
          { value: "tv", label: "Smart TV" },
          { value: "stick", label: "Streaming stick" },
          { value: "phone", label: "Phone or tablet" },
          { value: "computer", label: "Computer" },
        ]}
      />
      <TextArea id={`${prefix}-msg`} label="Message" optional placeholder="How can we help?" />
      <TextInput id={`${prefix}-dis`} label="Disabled field" optional disabled placeholder="Not editable" />
      <fieldset className={styles.fieldset}>
        <legend className={styles.legend}>Preferences</legend>
        <Check id={`${prefix}-c1`} label="Email me product updates" />
        <Check id={`${prefix}-r1`} type="radio" name={`${prefix}-contact`} label="Contact by email" defaultChecked />
        <Check id={`${prefix}-r2`} type="radio" name={`${prefix}-contact`} label="Contact by WhatsApp" />
      </fieldset>
      <Button type="button" fullWidth size="lg">
        Send message
      </Button>
    </form>
  );
}

export default function DesignPreviewPage() {
  return (
    <>
      {/* Intro */}
      <Section lighting="grid" spacing="md" labelledBy="dp-title" fadeTo="navy">
        <p className={styles.internal}>Internal review page · not indexed · not in navigation or sitemap</p>
        <h1 id="dp-title" className={styles.pageTitle}>
          Midnight Aurora <span className="text-gradient">design system</span>
        </h1>
        <p className={styles.lead}>
          The foundation every XiroTV page is built from. Tokens live in <code className={styles.code}>src/styles/tokens.css</code>;
          components read semantic tokens, so the same component adapts to dark, navy and light sections.
        </p>
        <nav aria-label="Design system sections" className={styles.toc}>
          <ul role="list">
            {toc.map(([id, label]) => (
              <li key={id}>
                <a href={`#${id}`}>{label}</a>
              </li>
            ))}
          </ul>
        </nav>
      </Section>

      {/* 1. Colour */}
      <Section tone="navy" id="colours" labelledBy="dp-colours">
        <Heading id="dp-colours" eyebrow="01 · Colour" title="Palette">
          Five primary colours and three supporting colours. Every ratio below was calculated against WCAG 2.1.
        </Heading>
        <h3 className={styles.subhead}>Primary</h3>
        <ul role="list" className={styles.swatches}>
          {primary.map((c) => (
            <Swatch key={c.token} {...c} />
          ))}
        </ul>
        <h3 className={styles.subhead}>Supporting</h3>
        <ul role="list" className={styles.swatches}>
          {supporting.map((c) => (
            <Swatch key={c.token} {...c} />
          ))}
        </ul>
        <h3 className={styles.subhead}>Gradients and lighting</h3>
        <div className={styles.gradients}>
          <div className={`${styles.gradientTile} ${styles.gAurora}`}><code>--gradient-aurora</code></div>
          <div className={`${styles.gradientTile} ${styles.gPrimary}`}><code>--gradient-primary</code></div>
          <div className={`${styles.gradientTile} ${styles.gHero}`}><code>--gradient-hero-light</code></div>
          <div className={`${styles.gradientTile} ${styles.gText}`}>
            <span className="text-gradient">Gradient text</span>
          </div>
        </div>
        <h3 className={styles.subhead}>Contrast</h3>
        <ul role="list" className={styles.contrast}>
          {[
            ["Soft White on Midnight", "18.1:1", "#F5F7FF", "#080D1A"],
            ["Muted on Midnight", "8.0:1", "#9AA6C7", "#080D1A"],
            ["Lavender on Midnight", "9.7:1", "#A5B4FC", "#080D1A"],
            ["Cyan on Midnight", "9.5:1", "#19C8D4", "#080D1A"],
            ["White on Indigo", "4.9:1", "#FFFFFF", "#6558F5"],
            ["Navy on Soft White", "16.0:1", "#111B32", "#F5F7FF"],
            ["Muted on Soft White", "6.8:1", "#4A5675", "#F5F7FF"],
            ["Indigo strong on Soft White", "5.9:1", "#5145E5", "#F5F7FF"],
          ].map(([pair, ratio, fg, bg]) => (
            <li key={pair} style={{ color: fg, background: bg }}>
              <span>{pair}</span>
              <strong>{ratio}</strong>
            </li>
          ))}
        </ul>
      </Section>

      {/* 2. Typography (light) */}
      <Section tone="light" lighting="soft" id="typography" labelledBy="dp-type">
        <Heading id="dp-type" eyebrow="02 · Typography" title="Type scale and hierarchy">
          Plus Jakarta Sans for headings, Inter for body, navigation and interface. Sizes are fluid between 320px and
          1920px viewports.
        </Heading>
        <div className={styles.typeGrid}>
          <ul role="list" className={styles.scaleList}>
            {typeScale.map(([name, token, range]) => (
              <li key={token}>
                <span className={styles.scaleName}>{name}</span>
                <code className={styles.code}>{token}</code>
                <span className={styles.muted}>{range}</span>
              </li>
            ))}
          </ul>
          <div className={styles.typeStack}>
            <p className={styles.display}>Display</p>
            <p className={styles.h1}>Heading one</p>
            <p className={styles.h2}>Heading two</p>
            <p className={styles.h3}>Heading three</p>
            <p className={styles.h4}>Heading four</p>
            <p className={styles.large}>Large lead text introduces a page or section in one or two sentences.</p>
            <p>
              Body text is set in Inter at 16px with a 1.65 line height and a 70 character measure, which keeps help
              articles comfortable to read on any screen. <a href="#typography">Links look like this</a>.
            </p>
            <p className={styles.muted}>Muted text is for supporting details, captions and metadata.</p>
            <p className={styles.small}>Small text · 14px · for labels and fine print.</p>
          </div>
        </div>
      </Section>

      {/* 3. Buttons */}
      <Section id="buttons" lighting="soft" labelledBy="dp-buttons">
        <Heading id="dp-buttons" eyebrow="03 · Buttons" title="Variants and states">
          States are forced here for review. In use, hover only enhances; every action works by tap and keyboard.
        </Heading>
        <ButtonMatrix />
        <h3 className={styles.subhead}>Sizes and icons</h3>
        <div className={styles.row}>
          <Button size="lg" iconEnd={<ArrowRight size={18} />}>
            Large with icon
          </Button>
          <Button iconStart={<PlayCircle size={18} />}>Medium with icon</Button>
          <Button variant="outline" size="lg">
            Large outline
          </Button>
        </div>
      </Section>

      <Section tone="light" spacing="sm" labelledBy="dp-buttons-light">
        <h3 id="dp-buttons-light" className={styles.subheadTop}>
          Buttons on light
        </h3>
        <div className={styles.row}>
          <Button size="lg">Primary</Button>
          <Button variant="secondary" size="lg">
            Secondary
          </Button>
          <Button variant="outline" size="lg">
            Outline
          </Button>
          <Button variant="ghost">Ghost</Button>
          <Button disabled>Disabled</Button>
        </div>
      </Section>

      {/* 4. Surfaces */}
      <Section tone="navy" id="surfaces" labelledBy="dp-surfaces">
        <Heading id="dp-surfaces" eyebrow="04 · Surfaces" title="Section tones and transitions">
          Dark for hero and showcase areas, light for information, a dark footer. Sections can fade into the next tone.
        </Heading>
        <div className={styles.tones}>
          <div className={styles.tone} data-tone-sample="dark">
            <strong>Dark</strong>
            <span>Midnight background · hero, showcase</span>
          </div>
          <div className={styles.tone} data-tone-sample="navy">
            <strong>Navy</strong>
            <span>Navy background · supporting bands</span>
          </div>
          <div className={styles.tone} data-tone-sample="light" data-tone="light">
            <strong>Light</strong>
            <span>Soft white · information, content</span>
          </div>
        </div>
        <h3 className={styles.subhead}>Lighting options</h3>
        <div className={styles.lightingGrid}>
          {(["soft", "hero", "grid"] as const).map((l) => (
            <div key={l} className={`${styles.lightingTile} ${styles[`l_${l}`]}`}>
              <code>lighting=&quot;{l}&quot;</code>
            </div>
          ))}
        </div>
      </Section>

      <Section lighting="hero" spacing="sm" fadeTo="light" labelledBy="dp-fade">
        <h3 id="dp-fade" className={styles.subheadTop}>
          Gradient transition example
        </h3>
        <p className={styles.muted}>
          This dark section uses <code className={styles.code}>fadeTo=&quot;light&quot;</code> to blend into the light
          section below.
        </p>
      </Section>

      {/* 5. Cards */}
      <Section tone="light" id="cards" labelledBy="dp-cards">
        <Heading id="dp-cards" eyebrow="05 · Cards" title="Card variants on light">
          The same components on a light section. Hover lifts only on devices that support hover.
        </Heading>
        <CardSet />
      </Section>

      <Section lighting="soft" labelledBy="dp-cards-dark">
        <h3 id="dp-cards-dark" className={styles.subheadTop}>
          Card variants on dark
        </h3>
        <CardSet />
      </Section>

      {/* 6. Borders and shadows */}
      <Section tone="light" id="depth" labelledBy="dp-depth">
        <Heading id="dp-depth" eyebrow="06 · Depth" title="Borders, radii and shadows" />
        <h3 className={styles.subhead}>Radii</h3>
        <ul role="list" className={styles.tiles}>
          {radii.map((r) => (
            <li key={r} className={styles.tile} style={{ borderRadius: `var(${r})` }}>
              <code className={styles.code}>{r}</code>
            </li>
          ))}
        </ul>
        <h3 className={styles.subhead}>Shadows</h3>
        <ul role="list" className={styles.tiles}>
          {shadows.map((s) => (
            <li key={s} className={styles.tile} style={{ boxShadow: `var(${s})` }}>
              <code className={styles.code}>{s}</code>
            </li>
          ))}
        </ul>
        <h3 className={styles.subhead}>Borders</h3>
        <ul role="list" className={styles.tiles}>
          <li className={styles.tile}>
            <code className={styles.code}>--border</code>
          </li>
          <li className={styles.tile} style={{ borderColor: "var(--border-strong)" }}>
            <code className={styles.code}>--border-strong</code>
          </li>
          <li className={`${styles.tile} ${styles.focusTile}`}>
            <code className={styles.code}>--focus-ring</code>
          </li>
        </ul>
      </Section>

      {/* 7. Forms */}
      <Section tone="navy" id="forms" labelledBy="dp-forms">
        <Heading id="dp-forms" eyebrow="07 · Forms" title="Form controls">
          48px fields, 16px text so iOS does not zoom, visible labels, hints and errors linked for screen readers.
        </Heading>
        <div className={styles.formGrid}>
          <Card variant="raised">
            <h3 className={styles.cardTitle}>On dark</h3>
            <FormSample prefix="dark" />
          </Card>
          <div data-tone="light" className={styles.lightPanel}>
            <Card variant="surface">
              <h3 className={styles.cardTitle}>On light</h3>
              <FormSample prefix="light" />
            </Card>
          </div>
        </div>
      </Section>

      {/* 8. Spacing */}
      <Section tone="light" id="spacing" labelledBy="dp-spacing">
        <Heading id="dp-spacing" eyebrow="08 · Spacing" title="Spacing system">
          A 4px base scale. Section padding and side gutters are fluid: <code className={styles.code}>--space-section</code>{" "}
          runs from 56px to 112px, <code className={styles.code}>--gutter</code> from 16px to 32px.
        </Heading>
        <ul role="list" className={styles.spaceList}>
          {spacing.map((s) => (
            <li key={s}>
              <code className={styles.code}>{s}</code>
              <span className={styles.bar} style={{ width: `var(${s})` }} />
            </li>
          ))}
        </ul>
      </Section>

      {/* 9. Responsive layout */}
      <Section id="layout" lighting="soft" labelledBy="dp-layout">
        <Heading id="dp-layout" eyebrow="09 · Layout" title="Responsive layout">
          Containers cap line length on large screens; grids reflow by available space instead of fixed device sizes.
          Resize the window to see the columns change.
        </Heading>
        <div className={styles.breakpoints}>
          {[
            ["Mobile", "320–767px", "1 column, menu sheet"],
            ["Tablet", "768–1023px", "2 columns"],
            ["Laptop", "1024–1439px", "3 columns, desktop nav"],
            ["Desktop", "1440–1919px", "4 columns"],
            ["Large", "1920px+", "Content capped at 1280px"],
          ].map(([name, range, note]) => (
            <div key={name} className={styles.bp}>
              <strong>{name}</strong>
              <span className={styles.code}>{range}</span>
              <span className={styles.muted}>{note}</span>
            </div>
          ))}
        </div>
        <h3 className={styles.subhead}>Auto-fit grid</h3>
        <div className={styles.demoGrid}>
          {Array.from({ length: 8 }, (_, i) => (
            <div key={i} className={styles.demoCell}>
              {i + 1}
            </div>
          ))}
        </div>
        <h3 className={styles.subhead}>Split layout</h3>
        <div className={styles.split}>
          <div className={styles.demoCell}>Text column</div>
          <div className={styles.demoCell}>Media column (stacks below 1024px)</div>
        </div>
      </Section>

      {/* 10. Navigation and footer */}
      <Section tone="navy" id="navigation" labelledBy="dp-nav">
        <Heading id="dp-nav" eyebrow="10 · Navigation" title="Navigation and footer">
          The live header is at the top of this page and the live footer at the bottom. Below is the mobile menu as it
          appears under 1024px.
        </Heading>
        <div className={styles.navDemo}>
          <div className={styles.phone}>
            <div className={styles.phoneBar}>
              <Logo idPrefix="dp-phone" size="sm" asLink={false} />
              <span className={styles.phoneClose} aria-hidden="true">
                <X size={18} />
              </span>
            </div>
            <div className={styles.phoneBody}>
              <MobileMenuPanel items={primaryNav} cta={primaryCta} />
            </div>
          </div>
          <ul role="list" className={styles.navNotes}>
            <li>Desktop (1024px+): logo, centred navigation pill, Sign in and primary call to action.</li>
            <li>Below 1024px: one menu button opens this sheet; focus is trapped, Escape closes it, page scroll locks.</li>
            <li>Current page is marked with aria-current and a highlighted pill.</li>
            <li>Header and sheet respect notch and home-indicator safe areas.</li>
            <li>Footer: support CTA panel, brand and company placeholders, Service, Support, Company and Legal columns, copyright, back to top, closing wordmark.</li>
          </ul>
        </div>
      </Section>

      {/* 11. Logo */}
      <Section tone="navy" id="brand" labelledBy="dp-brand">
        <Heading id="dp-brand" eyebrow="11 · Brand" title="Logo">
          An original mark: an aurora tile with a woven X. The tile carries its own background, so the mark reads the
          same on dark and light and stays clear at 16px.
        </Heading>
        <div className={styles.logoGrid}>
          <div className={styles.logoTile} data-surface="dark">
            <Logo idPrefix="dp-l1" size="lg" asLink={false} />
          </div>
          <div className={styles.logoTile} data-surface="light" data-tone="light">
            <Logo idPrefix="dp-l2" size="lg" asLink={false} />
          </div>
          <div className={styles.logoTile} data-surface="dark">
            <div className={styles.markSizes}>
              {[64, 40, 32, 24, 16].map((s) => (
                <LogoMark key={s} idPrefix={`dp-m${s}`} size={s} />
              ))}
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
