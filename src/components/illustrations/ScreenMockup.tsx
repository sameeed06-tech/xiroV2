/**
 * Abstract TV-and-phone mockup in brand colours. Purely decorative: the "interface" is
 * generic shapes, so it makes no claim about channels, content or features.
 */
export function ScreenMockup({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 640 440" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="sm-screen" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#18243F" />
          <stop offset="1" stopColor="#0B1224" />
        </linearGradient>
        <linearGradient id="sm-aurora" x1="0" y1="0" x2="1" y2="0.6">
          <stop offset="0" stopColor="#6558F5" />
          <stop offset="1" stopColor="#19C8D4" />
        </linearGradient>
        <radialGradient id="sm-glow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#6558F5" stopOpacity="0.45" />
          <stop offset="1" stopColor="#6558F5" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="sm-edge" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#A5B4FC" stopOpacity="0.5" />
          <stop offset="1" stopColor="#A5B4FC" stopOpacity="0.08" />
        </linearGradient>
      </defs>

      <ellipse cx="320" cy="210" rx="300" ry="190" fill="url(#sm-glow)" />

      {/* TV */}
      <rect x="40" y="30" width="520" height="320" rx="20" fill="#0B1224" stroke="url(#sm-edge)" strokeWidth="1.5" />
      <rect x="54" y="44" width="492" height="292" rx="12" fill="url(#sm-screen)" />
      {/* hero tile */}
      <rect x="74" y="64" width="452" height="150" rx="12" fill="url(#sm-aurora)" opacity="0.9" />
      <path d="M74 176c90-40 190 10 300-24s152-20 152-20v70a12 12 0 0 1-12 12H86a12 12 0 0 1-12-12z" fill="#080D1A" opacity="0.35" />
      <rect x="96" y="92" width="150" height="14" rx="7" fill="#F5F7FF" opacity="0.95" />
      <rect x="96" y="116" width="96" height="10" rx="5" fill="#F5F7FF" opacity="0.6" />
      <rect x="96" y="150" width="88" height="30" rx="15" fill="#F5F7FF" />
      <path d="M134 158l12 7-12 7z" fill="#6558F5" />
      {/* row of tiles */}
      <g opacity="0.95">
        <rect x="74" y="232" width="104" height="62" rx="10" fill="#18243F" stroke="#A5B4FC" strokeOpacity="0.18" />
        <rect x="190" y="232" width="104" height="62" rx="10" fill="#18243F" stroke="#A5B4FC" strokeOpacity="0.18" />
        <rect x="306" y="232" width="104" height="62" rx="10" fill="#18243F" stroke="#19C8D4" strokeOpacity="0.6" />
        <rect x="422" y="232" width="104" height="62" rx="10" fill="#18243F" stroke="#A5B4FC" strokeOpacity="0.18" />
        <rect x="86" y="306" width="70" height="8" rx="4" fill="#9AA6C7" opacity="0.5" />
        <rect x="202" y="306" width="56" height="8" rx="4" fill="#9AA6C7" opacity="0.5" />
        <rect x="318" y="306" width="76" height="8" rx="4" fill="#19C8D4" opacity="0.8" />
        <rect x="434" y="306" width="60" height="8" rx="4" fill="#9AA6C7" opacity="0.5" />
      </g>
      {/* stand */}
      <path d="M270 350h60l14 28h-88z" fill="#111B32" />
      <rect x="220" y="376" width="160" height="8" rx="4" fill="#18243F" />

      {/* Phone */}
      <g transform="translate(500 170)">
        <rect width="118" height="232" rx="22" fill="#0B1224" stroke="url(#sm-edge)" strokeWidth="1.5" />
        <rect x="9" y="12" width="100" height="208" rx="14" fill="url(#sm-screen)" />
        <rect x="45" y="18" width="28" height="6" rx="3" fill="#080D1A" />
        <rect x="18" y="34" width="82" height="60" rx="9" fill="url(#sm-aurora)" />
        <path d="M54 54l14 9-14 9z" fill="#F5F7FF" />
        <rect x="18" y="104" width="60" height="8" rx="4" fill="#F5F7FF" opacity="0.85" />
        <rect x="18" y="118" width="42" height="6" rx="3" fill="#9AA6C7" opacity="0.6" />
        <rect x="18" y="138" width="38" height="30" rx="7" fill="#18243F" stroke="#A5B4FC" strokeOpacity="0.2" />
        <rect x="62" y="138" width="38" height="30" rx="7" fill="#18243F" stroke="#A5B4FC" strokeOpacity="0.2" />
        <rect x="18" y="176" width="38" height="30" rx="7" fill="#18243F" stroke="#A5B4FC" strokeOpacity="0.2" />
        <rect x="62" y="176" width="38" height="30" rx="7" fill="#18243F" stroke="#19C8D4" strokeOpacity="0.6" />
      </g>
    </svg>
  );
}
