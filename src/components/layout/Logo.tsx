import Link from "next/link";

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2" aria-label="Xirotv home">
      <svg width="32" height="32" viewBox="0 0 32 32" aria-hidden="true">
        <defs>
          <linearGradient id="logo-g" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="var(--primary-glow)" />
            <stop offset="1" stopColor="var(--accent)" />
          </linearGradient>
        </defs>
        <rect x="2" y="5" width="28" height="20" rx="5" fill="url(#logo-g)" />
        <path d="M13 10.5v9l7.5-4.5z" fill="var(--bg)" />
        <rect x="10" y="27" width="12" height="2" rx="1" fill="var(--muted)" />
      </svg>
      <span className="font-display text-xl font-semibold tracking-tight">
        Xiro<span className="text-accent">tv</span>
      </span>
    </Link>
  );
}
