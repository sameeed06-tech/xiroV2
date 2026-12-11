/** Original hero illustration: a TV showing a night match, with catch-up and record overlays. */
export function HeroScene({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 560 420" className={className} role="img" aria-labelledby="hero-scene-title">
      <title id="hero-scene-title">A TV showing a live football match with catch-up and recording controls</title>
      <defs>
        <linearGradient id="hs-screen" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1c2540" />
          <stop offset="1" stopColor="#0b1020" />
        </linearGradient>
        <linearGradient id="hs-pitch" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#22e39a" stopOpacity="0.55" />
          <stop offset="1" stopColor="#0f7a52" stopOpacity="0.9" />
        </linearGradient>
        <radialGradient id="hs-glow" cx="0.5" cy="0.4" r="0.6">
          <stop offset="0" stopColor="#7c5cff" stopOpacity="0.55" />
          <stop offset="1" stopColor="#7c5cff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="hs-light" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f5f7ff" stopOpacity="0.5" />
          <stop offset="1" stopColor="#f5f7ff" stopOpacity="0" />
        </linearGradient>
      </defs>

      <ellipse cx="280" cy="200" rx="280" ry="200" fill="url(#hs-glow)" />

      {/* TV */}
      <rect x="60" y="50" width="440" height="270" rx="18" fill="#141b2e" stroke="#26304d" strokeWidth="2" />
      <rect x="76" y="66" width="408" height="238" rx="10" fill="url(#hs-screen)" />

      {/* stadium lights */}
      <path d="M110 66 L150 66 L200 170 L130 170Z" fill="url(#hs-light)" opacity="0.5" />
      <path d="M410 66 L450 66 L430 170 L360 170Z" fill="url(#hs-light)" opacity="0.5" />

      {/* pitch */}
      <path d="M90 304 L170 170 L390 170 L470 304Z" fill="url(#hs-pitch)" />
      <g className="draw-in" fill="none" stroke="#f5f7ff" strokeOpacity="0.7" strokeWidth="1.5">
        <path d="M120 286 L184 186 L376 186 L440 286Z" />
        <path d="M280 186 L280 286" />
        <ellipse cx="280" cy="232" rx="34" ry="14" />
      </g>
      {/* players */}
      <circle cx="240" cy="220" r="5" fill="#6c4bff" />
      <circle cx="320" cy="244" r="5" fill="#f5f7ff" />
      <circle cx="268" cy="258" r="5" fill="#6c4bff" />
      <circle cx="350" cy="212" r="5" fill="#f5f7ff" />
      <circle cx="296" cy="236" r="3" fill="#ffb020" />

      {/* live badge */}
      <rect x="92" y="82" width="62" height="24" rx="12" fill="#0b1020" fillOpacity="0.8" />
      <circle className="live-dot" cx="106" cy="94" r="4" fill="#ff4d6d" style={{ transformOrigin: "106px 94px" }} />
      <text x="116" y="98.5" fontSize="12" fontWeight="700" fill="#f5f7ff" fontFamily="sans-serif">LIVE</text>

      {/* score bug */}
      <rect x="356" y="82" width="112" height="24" rx="6" fill="#0b1020" fillOpacity="0.8" />
      <text x="368" y="98.5" fontSize="12" fill="#f5f7ff" fontFamily="sans-serif">HOME 1 – 0 AWAY</text>

      {/* player controls bar */}
      <rect x="92" y="268" width="376" height="28" rx="8" fill="#0b1020" fillOpacity="0.85" />
      <path d="M104 276 v12 l10 -6z" fill="#f5f7ff" />
      <rect x="124" y="280" width="250" height="4" rx="2" fill="#26304d" />
      <rect x="124" y="280" width="190" height="4" rx="2" fill="#6c4bff" />
      <circle cx="314" cy="282" r="5" fill="#f5f7ff" />
      <circle cx="392" cy="282" r="6" fill="#ff4d6d" />
      <text x="402" y="286" fontSize="10" fill="#f5f7ff" fontFamily="sans-serif">REC</text>
      <path d="M440 276 a6 6 0 1 0 6 6" fill="none" stroke="#22e39a" strokeWidth="2" />
      <path d="M446 272 v5 h-5" fill="none" stroke="#22e39a" strokeWidth="2" />

      {/* stand */}
      <rect x="250" y="320" width="60" height="16" fill="#141b2e" />
      <rect x="200" y="336" width="160" height="8" rx="4" fill="#26304d" />

      {/* phone */}
      <g transform="translate(450 250) rotate(8)">
        <rect width="78" height="146" rx="14" fill="#141b2e" stroke="#26304d" strokeWidth="2" />
        <rect x="7" y="12" width="64" height="122" rx="8" fill="#0b1020" />
        <rect x="14" y="22" width="50" height="30" rx="4" fill="url(#hs-pitch)" />
        <rect x="14" y="60" width="50" height="6" rx="3" fill="#26304d" />
        <rect x="14" y="72" width="36" height="6" rx="3" fill="#26304d" />
        <rect x="14" y="90" width="50" height="18" rx="9" fill="#6c4bff" />
        <text x="22" y="102.5" fontSize="8" fontWeight="700" fill="#fff" fontFamily="sans-serif">CATCH-UP</text>
      </g>
    </svg>
  );
}
