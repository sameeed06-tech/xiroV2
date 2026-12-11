import Link from "next/link";
import styles from "./Logo.module.css";

/** Text-based XiroTV wordmark with a simple mark. Placeholder until a final logo is supplied. */
export function Logo({ className }: { className?: string }) {
  return (
    <Link href="/" className={[styles.logo, className].filter(Boolean).join(" ")} aria-label="XiroTV home">
      <svg className={styles.mark} viewBox="0 0 32 32" width="32" height="32" aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id="xirotv-mark" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="var(--color-indigo)" />
            <stop offset="1" stopColor="var(--color-cyan)" />
          </linearGradient>
        </defs>
        <rect x="1" y="1" width="30" height="30" rx="9" fill="url(#xirotv-mark)" />
        <path d="M10 10l12 12M22 10L10 22" stroke="var(--color-soft-white)" strokeWidth="3" strokeLinecap="round" />
      </svg>
      <span className={styles.word}>
        Xiro<span className={styles.tv}>TV</span>
      </span>
    </Link>
  );
}
