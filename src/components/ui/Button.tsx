import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import styles from "./Button.module.css";

type StyleProps = {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "md" | "lg";
  fullWidth?: boolean;
  iconStart?: ReactNode;
  iconEnd?: ReactNode;
  className?: string;
  children: ReactNode;
};

type LinkProps = StyleProps &
  Omit<ComponentPropsWithoutRef<"a">, keyof StyleProps | "href"> & {
    href: string;
    /** Opens in a new tab with safe rel attributes; use for off-site links only. */
    external?: boolean;
  };

type NativeButtonProps = StyleProps &
  Omit<ComponentPropsWithoutRef<"button">, keyof StyleProps> & { href?: never };

export type ButtonProps = LinkProps | NativeButtonProps;

/** One button foundation for links and actions. Renders a link when href is set, otherwise a <button>. */
export function Button(props: ButtonProps) {
  const { variant = "primary", size = "md", fullWidth, iconStart, iconEnd, className, children, ...rest } = props;
  const cls = [styles.button, styles[variant], styles[size], fullWidth && styles.fullWidth, className]
    .filter(Boolean)
    .join(" ");
  const content = (
    <>
      {iconStart && <span className={styles.icon} aria-hidden="true">{iconStart}</span>}
      <span>{children}</span>
      {iconEnd && <span className={styles.icon} aria-hidden="true">{iconEnd}</span>}
    </>
  );

  if ("href" in rest && typeof rest.href === "string") {
    const { href, external, ...anchorProps } = rest as Omit<LinkProps, keyof StyleProps>;
    if (external) {
      return (
        <a {...anchorProps} href={href} className={cls} target="_blank" rel="noopener noreferrer">
          {content}
        </a>
      );
    }
    return (
      <Link {...anchorProps} href={href} className={cls}>
        {content}
      </Link>
    );
  }

  const { type = "button", ...buttonProps } = rest as Omit<NativeButtonProps, keyof StyleProps>;
  return (
    <button {...buttonProps} type={type} className={cls}>
      {content}
    </button>
  );
}
