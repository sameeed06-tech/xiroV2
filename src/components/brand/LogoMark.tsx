type LogoMarkProps = {
  size?: number;
  /** Unique per instance on a page, so SVG gradient and mask ids never collide. */
  idPrefix: string;
  className?: string;
};

/**
 * XiroTV mark: an aurora-gradient tile carrying a woven "X". The tile gives the mark its own
 * background, so it reads the same on dark and light surfaces and stays legible at 16px.
 */
export function LogoMark({ size = 36, idPrefix, className }: LogoMarkProps) {
  const g = `${idPrefix}-g`;
  const sheen = `${idPrefix}-s`;
  const mask = `${idPrefix}-m`;
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 40 40"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={g} x1="4" y1="2" x2="36" y2="38" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#6558F5" />
          <stop offset="1" stopColor="#19C8D4" />
        </linearGradient>
        <linearGradient id={sheen} x1="20" y1="0" x2="20" y2="22" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#fff" stopOpacity=".28" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <mask id={mask} maskUnits="userSpaceOnUse" x="0" y="0" width="40" height="40">
          <rect width="40" height="40" fill="#fff" />
          <path d="M13 13l14 14" stroke="#000" strokeWidth="10" strokeLinecap="round" />
        </mask>
      </defs>
      <rect width="40" height="40" rx="11" fill={`url(#${g})`} />
      <rect width="40" height="40" rx="11" fill={`url(#${sheen})`} />
      <path d="M27 13L13 27" stroke="#F5F7FF" strokeOpacity=".72" strokeWidth="5" strokeLinecap="round" mask={`url(#${mask})`} />
      <path d="M13 13l14 14" stroke="#F5F7FF" strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
}
