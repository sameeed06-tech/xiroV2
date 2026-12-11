import type { ElementType, ReactNode } from "react";
import styles from "./Card.module.css";

type CardProps = {
  as?: ElementType;
  /** surface: default panel · raised: lifted panel · glass: translucent over lighting · outline: border only · feature: gradient border highlight */
  variant?: "surface" | "raised" | "glass" | "outline" | "feature";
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
