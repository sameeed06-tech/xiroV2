import type { ElementType, ReactNode } from "react";
import styles from "./Card.module.css";

type CardProps = {
  as?: ElementType;
  variant?: "surface" | "glass" | "outline";
  interactive?: boolean;
  className?: string;
  children: ReactNode;
};

/** Basic surface for grouped content. Colours follow the surrounding section tone. */
export function Card({ as: Tag = "div", variant = "surface", interactive, className, children }: CardProps) {
  return (
    <Tag className={[styles.card, styles[variant], interactive && styles.interactive, className].filter(Boolean).join(" ")}>
      {children}
    </Tag>
  );
}
