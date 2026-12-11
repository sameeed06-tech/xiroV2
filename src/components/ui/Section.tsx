import type { ReactNode } from "react";
import { Container } from "./Container";
import styles from "./Section.module.css";

type Tone = "dark" | "navy" | "light";

type SectionProps = {
  tone?: Tone;
  /**
   * Background lighting. "hero": indigo key light and cyan rim light (dark only) ·
   * "soft": subtle aurora wash · "grid": faint technical grid under the lighting.
   */
  lighting?: "none" | "soft" | "hero" | "grid";
  /** Fade the bottom edge into the next section's tone for a smooth transition. */
  fadeTo?: Tone;
  spacing?: "sm" | "md" | "lg";
  containerSize?: "md" | "lg" | "xl" | "xxl";
  id?: string;
  labelledBy?: string;
  className?: string;
  children: ReactNode;
};

/** Page section with a tone (dark, navy or light) that switches the semantic colour tokens. */
export function Section({
  tone = "dark",
  lighting = "none",
  fadeTo,
  spacing = "md",
  containerSize,
  id,
  labelledBy,
  className,
  children,
}: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      data-tone={tone === "dark" ? undefined : tone}
      className={[
        styles.section,
        styles[spacing],
        fadeTo && styles[`fade-${fadeTo}`],
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {lighting !== "none" && <div aria-hidden="true" className={`${styles.lighting} ${styles[lighting]}`} />}
      <Container size={containerSize}>{children}</Container>
    </section>
  );
}
