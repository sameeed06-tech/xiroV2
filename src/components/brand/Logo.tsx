import Link from "next/link";
import { LogoMark } from "./LogoMark";
import styles from "./Logo.module.css";

type LogoProps = {
  idPrefix: string;
  size?: "sm" | "md" | "lg";
  /** Render as a home link (default) or as plain artwork. */
  asLink?: boolean;
  className?: string;
};

const markSize = { sm: 28, md: 34, lg: 44 } as const;

/** XiroTV logo: mark plus wordmark. The wordmark uses the section's text colour, so it works on dark and light. */
export function Logo({ idPrefix, size = "md", asLink = true, className }: LogoProps) {
  const content = (
    <>
      <LogoMark idPrefix={idPrefix} size={markSize[size]} className={styles.mark} />
      <span className={styles.word}>
        Xiro<span className={styles.tv}>TV</span>
      </span>
    </>
  );
  const cls = [styles.logo, styles[size], className].filter(Boolean).join(" ");
  if (!asLink) {
    return (
      <span className={cls} role="img" aria-label="XiroTV">
        {content}
      </span>
    );
  }
  return (
    <Link href="/" className={cls} aria-label="XiroTV home">
      {content}
    </Link>
  );
}
