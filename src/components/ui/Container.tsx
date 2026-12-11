import type { ElementType, ReactNode } from "react";
import styles from "./Container.module.css";

type ContainerProps = {
  as?: ElementType;
  size?: "md" | "lg" | "xl" | "xxl";
  className?: string;
  children: ReactNode;
};

/** Centred, width-limited content area with fluid side gutters and safe-area padding. */
export function Container({ as: Tag = "div", size = "xl", className, children }: ContainerProps) {
  return <Tag className={[styles.container, styles[size], className].filter(Boolean).join(" ")}>{children}</Tag>;
}
