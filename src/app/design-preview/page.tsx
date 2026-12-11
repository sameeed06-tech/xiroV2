import { ArrowRight, MonitorSmartphone, PlayCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Section } from "@/components/ui/Section";
import { pageMetadata } from "@/lib/seo";
import styles from "./page.module.css";

// Internal development page: never indexed, never in the sitemap.
export const metadata = pageMetadata({
  title: "Design system preview (internal)",
  description: "Internal preview of the XiroTV design system.",
  path: "/design-preview",
  noIndex: true,
});

const primary = [
  { name: "Midnight", token: "--color-midnight", hex: "#080D1A" },
  { name: "Navy", token: "--color-navy", hex: "#111B32" },
  { name: "Indigo", token: "--color-indigo", hex: "#6558F5" },
  { name: "Cyan", token: "--color-cyan", hex: "#19C8D4" },
  { name: "Soft White", token: "--color-soft-white", hex: "#F5F7FF" },
];

const supporting = [
  { name: "Lavender", token: "--color-lavender", hex: "#A5B4FC" },
  { name: "Emerald", token: "--color-emerald", hex: "#24D18C" },
  { name: "Amber", token: "--color-amber", hex: "#FFB454" },
];

const contrast = [
  ["Soft White on Midnight", "18.1:1"],
  ["Muted (#9AA6C7) on Midnight", "8.0:1"],
  ["Lavender on Midnight", "9.7:1"],
  ["Cyan on Midnight", "9.5:1"],
  ["White on Indigo (primary button)", "4.9:1"],
  ["Navy on Soft White", "16.0:1"],
  ["Muted (#4A5675) on Soft White", "6.8:1"],
  ["Indigo strong (#5145E5) on Soft White", "5.9:1"],
];

const spacing = ["--space-2", "--space-4", "--space-6", "--space-8", "--space-12", "--space-16"];
const radii = ["--radius-sm", "--radius-md", "--radius-lg", "--radius-xl", "--radius-pill"];
const shadows = ["--shadow-sm", "--shadow-md", "--shadow-lg", "--shadow-glow"];

function Swatch({ name, token, hex }: { name: string; token: string; hex: string }) {
  return (
    <li className={styles.swatch}>
      <span className={styles.chip} style={{ background: `var(${token})` }} />
      <span className={styles.swatchName}>{name}</span>
      <code className={styles.code}>{hex}</code>
      <code className={styles.code}>{token}</code>
    </li>
  );
}

function DemoCards() {
  return (
    <div className={styles.cardGrid}>
      <Card interactive>
        <PlayCircle className={styles.cardIcon} size={28} aria-hidden="true" />
        <h3 className={styles.cardTitle}>Surface card</h3>
        <p className={styles.muted}>Default card on the section surface with a soft shadow.</p>
      </Card>
      <Card variant="glass" interactive>
        <MonitorSmartphone className={styles.cardIcon} size={28} aria-hidden="true" />
        <h3 className={styles.cardTitle}>Glass card</h3>
        <p className={styles.muted}>Translucent panel for use over aurora backgrounds.</p>
      </Card>
      <Card variant="outline">
        <h3 className={styles.cardTitle}>Outline card</h3>
        <p className={styles.muted}>Lightweight grouping with a border only.</p>
        <a href="#buttons" className={styles.inlineLink}>
          Inline link style
        </a>
      </Card>
    </div>
  );
}

export default function DesignPreviewPage() {
  return (
    <>
      <Section aurora spacing="sm" labelledBy="dp-title">
        <p className={styles.eyebrow}>Internal preview, not indexed</p>
        <h1 id="dp-title">Midnight Aurora design system</h1>
        <p className={styles.lead}>
          Tokens live in <code className={styles.code}>src/styles/tokens.css</code>. Components read semantic tokens,
          so the same component adapts to dark, navy and light sections.
        </p>
      </Section>

      <Section tone="navy" spacing="sm" labelledBy="dp-colours">
        <h2 id="dp-colours">Colour palette</h2>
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
        <h3 className={styles.subhead}>Gradients</h3>
        <div className={styles.gradients}>
          <div className={styles.gradientAurora}>--gradient-aurora</div>
          <div className={styles.gradientSoft}>--gradient-aurora-soft</div>
        </div>
        <h3 className={styles.subhead}>Contrast (WCAG 2.1, calculated)</h3>
        <ul role="list" className={styles.contrast}>
          {contrast.map(([pair, ratio]) => (
            <li key={pair}>
              <span>{pair}</span>
              <strong>{ratio}</strong>
            </li>
          ))}
        </ul>
      </Section>

      <Section spacing="sm" labelledBy="dp-type">
        <h2 id="dp-type">Typography</h2>
        <div className={styles.typeStack}>
          <p className={styles.display}>Display, Plus Jakarta Sans</p>
          <h1 className={styles.asIs}>Heading 1, Plus Jakarta Sans</h1>
          <h2 className={styles.asIs}>Heading 2, Plus Jakarta Sans</h2>
          <h3 className={styles.asIs}>Heading 3, Plus Jakarta Sans</h3>
          <h4 className={styles.asIs}>Heading 4, Plus Jakarta Sans</h4>
          <p className={styles.leadSample}>Lead paragraph in Inter, used under page titles for a short summary.</p>
          <p>
            Body text in Inter. Comfortable line length and line height keep longer help articles readable on every
            screen size, from small phones to large monitors. <a href="#dp-type">This is a text link.</a>
          </p>
          <p className={styles.muted}>Muted supporting text for captions and secondary details.</p>
        </div>
      </Section>

      <Section tone="dark" spacing="sm" labelledBy="dp-buttons" id="buttons">
        <h2 id="dp-buttons">Buttons on dark</h2>
        <div className={styles.row}>
          <Button size="lg" iconEnd={<ArrowRight size={18} />}>
            Primary large
          </Button>
          <Button>Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="ghost">Ghost</Button>
          <Button disabled>Disabled</Button>
        </div>
        <h3 className={styles.subhead}>Cards on dark</h3>
        <DemoCards />
      </Section>

      <Section tone="light" spacing="sm" labelledBy="dp-light">
        <h2 id="dp-light">Light surface</h2>
        <p className={styles.muted}>Light sections switch the semantic tokens with data-tone=&quot;light&quot;.</p>
        <div className={styles.row}>
          <Button size="lg">Primary on light</Button>
          <Button variant="secondary" size="lg">
            Secondary on light
          </Button>
          <Button variant="ghost">Ghost</Button>
        </div>
        <DemoCards />
      </Section>

      <Section tone="navy" spacing="sm" labelledBy="dp-scale">
        <h2 id="dp-scale">Spacing, radii and shadows</h2>
        <h3 className={styles.subhead}>Spacing</h3>
        <ul role="list" className={styles.scale}>
          {spacing.map((s) => (
            <li key={s}>
              <span className={styles.bar} style={{ width: `var(${s})` }} />
              <code className={styles.code}>{s}</code>
            </li>
          ))}
        </ul>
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
      </Section>
    </>
  );
}
