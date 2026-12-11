import type { ReactNode } from "react";
import { Container } from "./Container";
import styles from "./Section.module.css";

type SectionProps = {
  tone?: "dark" | "navy" | "light";
  /** Adds the subtle indigo and cyan aurora glow. Use sparingly. */
  aurora?: boolean;
  spacing?: "sm" | "md";
  containerSize?: "md" | "lg" | "xl" | "xxl";
  id?: string;
  labelledBy?: string;
  className?: string;
  children: ReactNode;
};

/** Page section with a tone (dark, navy or light) that switches the semantic colour tokens. */
export function Section({
  tone = "dark",
  aurora,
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
      className={[styles.section, styles[spacing], aurora && styles.aurora, className].filter(Boolean).join(" ")}
    >
      <Container size={containerSize}>{children}</Container>
    </section>
  );
}
