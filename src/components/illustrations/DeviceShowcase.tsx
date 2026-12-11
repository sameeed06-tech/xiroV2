/**
 * Original hero illustration: a large TV and a phone showing a streaming interface.
 * Every title, tile and image is fictional placeholder art drawn in SVG, so it shows no
 * real programme, artwork or broadcaster and makes no claim about channels or features.
 * Server Component, no JavaScript. Ids are prefixed "ds-": render it once per page.
 */

const tiles = [
  { title: "COASTLINE", from: "#1d3a6b", to: "#0c1a33", accent: "#19c8d4", progress: 0.62 },
  { title: "THE QUIET HOUR", from: "#3a2a7a", to: "#120f2e", accent: "#a5b4fc", progress: 0.3 },
  { title: "IRON VALLEY", from: "#5a3418", to: "#1a0f0a", accent: "#ffb454", progress: 0.78 },
  { title: "AFTERGLOW", from: "#5b1f4a", to: "#160b1c", accent: "#ff9ad5", progress: 0.45 },
  { title: "BLUE NORTH", from: "#0f4d55", to: "#071a22", accent: "#24d18c", progress: 0.15 },
];

const newTiles = [
  { from: "#2b2f6e", to: "#0d0f26" },
  { from: "#123f4f", to: "#08161d" },
  { from: "#4a2d64", to: "#140c1d" },
  { from: "#3d4a1f", to: "#11160a" },
  { from: "#1c2c58", to: "#0a1020" },
];

/** Featured artwork, drawn in a 568 × 180 box: night sky, moon, aurora and mountains. */
function FeaturedArt() {
  return (
    <>
      <rect width="568" height="180" fill="url(#ds-sky)" />
      <circle cx="420" cy="52" r="26" fill="url(#ds-moon)" />
      <circle cx="420" cy="52" r="48" fill="#a5b4fc" opacity="0.08" />
      <path
        d="M120 92 C 210 40, 300 120, 390 70 S 540 60, 600 30 L 600 60 C 540 90, 470 96, 390 104 S 220 90, 120 120 Z"
        fill="url(#ds-aurora-ribbon)"
        opacity="0.55"
      />
      <path d="M0 150 L70 104 L120 128 L190 78 L250 122 L300 96 L360 134 L430 88 L500 126 L568 98 L568 180 L0 180 Z" fill="#141a3d" />
      <path d="M0 166 L60 140 L140 158 L220 126 L300 156 L380 132 L460 160 L520 140 L568 150 L568 180 L0 180 Z" fill="#0b1029" />
      <rect width="568" height="180" fill="url(#ds-fade-left)" />
    </>
  );
}

export function DeviceShowcase({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 760 560"
      role="img"
      aria-labelledby="ds-title"
      style={{ fontFamily: "var(--font-heading)" }}
    >
      <title id="ds-title">Illustration of a streaming app on a television and a phone, with fictional placeholder titles</title>
      <defs>
        <radialGradient id="ds-glow-a" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#6558F5" stopOpacity="0.55" />
          <stop offset="1" stopColor="#6558F5" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="ds-glow-b" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#19C8D4" stopOpacity="0.35" />
          <stop offset="1" stopColor="#19C8D4" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="ds-floor" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#6558F5" stopOpacity="0.5" />
          <stop offset="1" stopColor="#6558F5" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="ds-bezel" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1b2440" />
          <stop offset="1" stopColor="#070b16" />
        </linearGradient>
        <linearGradient id="ds-screen" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#0f1830" />
          <stop offset="1" stopColor="#080d1a" />
        </linearGradient>
        <linearGradient id="ds-sky" x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0" stopColor="#3b2f9e" />
          <stop offset="0.55" stopColor="#1a1f55" />
          <stop offset="1" stopColor="#0b1029" />
        </linearGradient>
        <radialGradient id="ds-moon" cx="0.4" cy="0.4" r="0.6">
          <stop offset="0" stopColor="#f5f7ff" />
          <stop offset="1" stopColor="#a5b4fc" />
        </radialGradient>
        <linearGradient id="ds-aurora-ribbon" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#6558F5" stopOpacity="0" />
          <stop offset="0.4" stopColor="#19C8D4" />
          <stop offset="1" stopColor="#24D18C" stopOpacity="0.2" />
        </linearGradient>
        <linearGradient id="ds-fade-left" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#080d1a" stopOpacity="0.92" />
          <stop offset="0.5" stopColor="#080d1a" stopOpacity="0.25" />
          <stop offset="1" stopColor="#080d1a" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="ds-primary" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#6558F5" />
          <stop offset="1" stopColor="#5446e8" />
        </linearGradient>
        <linearGradient id="ds-mark" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#6558F5" />
          <stop offset="1" stopColor="#19C8D4" />
        </linearGradient>
        <linearGradient id="ds-tile-shade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0.35" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity="0.65" />
        </linearGradient>
        {tiles.map((t, i) => (
          <linearGradient key={t.title} id={`ds-t${i}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor={t.from} />
            <stop offset="1" stopColor={t.to} />
          </linearGradient>
        ))}
        {newTiles.map((t, i) => (
          <linearGradient key={i} id={`ds-n${i}`} x1="0" y1="0" x2="0.6" y2="1">
            <stop offset="0" stopColor={t.from} />
            <stop offset="1" stopColor={t.to} />
          </linearGradient>
        ))}
        <clipPath id="ds-screen-clip">
          <rect width="656" height="376" rx="8" />
        </clipPath>
        <clipPath id="ds-banner-clip">
          <rect width="568" height="180" rx="10" />
        </clipPath>
        <clipPath id="ds-phone-clip">
          <rect width="112" height="240" rx="16" />
        </clipPath>
        <clipPath id="ds-phone-banner-clip">
          <rect width="96" height="64" rx="6" />
        </clipPath>
      </defs>

      {/* Lighting behind the devices */}
      <ellipse cx="330" cy="230" rx="330" ry="220" fill="url(#ds-glow-a)" />
      <ellipse cx="640" cy="320" rx="160" ry="160" fill="url(#ds-glow-b)" />
      <ellipse cx="380" cy="478" rx="300" ry="34" fill="url(#ds-floor)" />

      {/* Television */}
      <g>
        <rect x="364" y="420" width="32" height="40" fill="#0c1222" />
        <rect x="270" y="456" width="220" height="10" rx="5" fill="#141c33" />
        <rect x="270" y="456" width="220" height="2" rx="1" fill="#2a3557" />
        <rect x="40" y="20" width="680" height="404" rx="18" fill="url(#ds-bezel)" />
        <rect x="40.5" y="20.5" width="679" height="403" rx="17.5" fill="none" stroke="rgba(165,180,252,0.28)" />

        <g transform="translate(52 32)">
          <g clipPath="url(#ds-screen-clip)">
            <rect width="656" height="376" fill="url(#ds-screen)" />

            {/* Side rail */}
            <rect width="56" height="376" fill="#070b16" opacity="0.85" />
            <rect x="16" y="16" width="24" height="24" rx="7" fill="url(#ds-mark)" />
            <path d="M23 23 L33 33 M33 23 L23 33" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" />
            <rect x="12" y="62" width="32" height="32" rx="9" fill="#6558F5" />
            <path d="M21 79 L28 72 L35 79 V86 H21 Z" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinejoin="round" />
            <g fill="none" stroke="#9aa6c7" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="27" cy="117" r="6" />
              <path d="M31.5 121.5 L35 125" />
              <rect x="19" y="148" width="18" height="13" rx="3" />
              <path d="M24 145 L28 148 L32 145" />
              <rect x="19" y="182" width="7" height="7" rx="1.5" />
              <rect x="30" y="182" width="7" height="7" rx="1.5" />
              <rect x="19" y="193" width="7" height="7" rx="1.5" />
              <rect x="30" y="193" width="7" height="7" rx="1.5" />
              <circle cx="28" cy="344" r="7" />
              <circle cx="28" cy="344" r="2.5" />
            </g>

            {/* Featured banner */}
            <g transform="translate(72 16)">
              <g clipPath="url(#ds-banner-clip)">
                <FeaturedArt />
              </g>
              <text x="22" y="44" fill="#a5b4fc" fontSize="10" fontWeight="700" letterSpacing="1.6">
                FEATURED
              </text>
              <text x="22" y="78" fill="#f5f7ff" fontSize="30" fontWeight="800" letterSpacing="-0.5">
                Northern Signal
              </text>
              <text x="22" y="98" fill="#9aa6c7" fontSize="11" fontFamily="var(--font-body)">
                Drama · Series 1 · Placeholder title
              </text>
              <rect x="22" y="116" width="92" height="30" rx="15" fill="url(#ds-primary)" />
              <path d="M38 125 L46 131 L38 137 Z" fill="#fff" />
              <text x="54" y="135" fill="#fff" fontSize="11" fontWeight="700">
                Watch
              </text>
              <rect x="122" y="116.5" width="84" height="29" rx="14.5" fill="rgba(8,13,26,0.4)" stroke="rgba(245,247,255,0.35)" />
              <text x="138" y="135" fill="#f5f7ff" fontSize="11" fontWeight="600">
                + My list
              </text>
              <g fill="#f5f7ff">
                <rect x="470" y="160" width="16" height="4" rx="2" />
                <circle cx="494" cy="162" r="2" opacity="0.4" />
                <circle cx="504" cy="162" r="2" opacity="0.4" />
                <circle cx="514" cy="162" r="2" opacity="0.4" />
                <circle cx="524" cy="162" r="2" opacity="0.4" />
              </g>
            </g>

            {/* Row: continue watching */}
            <text x="72" y="222" fill="#f5f7ff" fontSize="12" fontWeight="700">
              Continue watching
            </text>
            {tiles.map((t, i) => {
              const x = 72 + i * 114;
              return (
                <g key={t.title} transform={`translate(${x} 232)`}>
                  <rect width="104" height="62" rx="7" fill={`url(#ds-t${i})`} />
                  <circle cx={70 - i * 6} cy={22 + (i % 2) * 6} r={14 + (i % 3) * 3} fill={t.accent} opacity="0.22" />
                  <path d={`M0 ${46 - (i % 3) * 4} Q 30 ${34 + i * 2} 60 ${44 - i} T 104 ${40 + (i % 2) * 6} V62 H0 Z`} fill="#000" opacity="0.28" />
                  <rect width="104" height="62" rx="7" fill="url(#ds-tile-shade)" />
                  <text x="8" y="48" fill="#f5f7ff" fontSize="7.5" fontWeight="700" letterSpacing="0.8">
                    {t.title}
                  </text>
                  <rect x="8" y="54" width="88" height="2.5" rx="1.25" fill="rgba(245,247,255,0.2)" />
                  <rect x="8" y="54" width={88 * t.progress} height="2.5" rx="1.25" fill="#6558F5" />
                  <rect x="0.5" y="0.5" width="103" height="61" rx="6.5" fill="none" stroke="rgba(165,180,252,0.18)" />
                </g>
              );
            })}

            {/* Row: new this week (cropped by the screen edge) */}
            <text x="72" y="316" fill="#f5f7ff" fontSize="12" fontWeight="700">
              New this week
            </text>
            {newTiles.map((t, i) => (
              <g key={i} transform={`translate(${72 + i * 114} 326)`}>
                <rect width="104" height="62" rx="7" fill={`url(#ds-n${i})`} />
                <circle cx={30 + i * 12} cy="20" r="10" fill="#f5f7ff" opacity="0.08" />
                <rect x="0.5" y="0.5" width="103" height="61" rx="6.5" fill="none" stroke="rgba(165,180,252,0.18)" />
              </g>
            ))}
          </g>
        </g>
        {/* Screen sheen */}
        <path d="M52 32 H420 L300 408 H52 Z" fill="#fff" opacity="0.025" />
      </g>

      {/* Phone */}
      <g transform="translate(600 262)">
        <rect x="-6" y="-6" width="124" height="252" rx="22" fill="url(#ds-bezel)" />
        <rect x="-5.5" y="-5.5" width="123" height="251" rx="21.5" fill="none" stroke="rgba(165,180,252,0.35)" />
        <g clipPath="url(#ds-phone-clip)">
          <rect width="112" height="240" fill="url(#ds-screen)" />
          <rect x="40" y="6" width="32" height="8" rx="4" fill="#05070d" />
          <rect x="8" y="22" width="14" height="14" rx="4" fill="url(#ds-mark)" />
          <path d="M12 26 L18 32 M18 26 L12 32" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" />
          <text x="27" y="33" fill="#f5f7ff" fontSize="9" fontWeight="800">
            XiroTV
          </text>
          <g transform="translate(8 44)">
            <g clipPath="url(#ds-phone-banner-clip)">
              <g transform="scale(0.169 0.356)">
                <FeaturedArt />
              </g>
            </g>
          </g>
          <text x="12" y="98" fill="#f5f7ff" fontSize="9" fontWeight="800">
            Northern Signal
          </text>
          <rect x="12" y="102" width="40" height="13" rx="6.5" fill="url(#ds-primary)" />
          <path d="M18 105.5 L22 108.5 L18 111.5 Z" fill="#fff" />
          <text x="25" y="111.5" fill="#fff" fontSize="6" fontWeight="700">
            Watch
          </text>
          <text x="8" y="134" fill="#f5f7ff" fontSize="7" fontWeight="700">
            Continue watching
          </text>
          {[0, 1].map((i) => (
            <g key={i} transform={`translate(${8 + i * 50} 140)`}>
              <rect width="46" height="30" rx="4" fill={`url(#ds-t${i})`} />
              <rect x="4" y="25" width="38" height="1.6" rx="0.8" fill="rgba(245,247,255,0.2)" />
              <rect x="4" y="25" width={38 * tiles[i].progress} height="1.6" rx="0.8" fill="#6558F5" />
            </g>
          ))}
          <text x="8" y="186" fill="#f5f7ff" fontSize="7" fontWeight="700">
            New this week
          </text>
          {[0, 1].map((i) => (
            <rect key={i} x={8 + i * 50} y="192" width="46" height="30" rx="4" fill={`url(#ds-n${i + 1})`} />
          ))}
          <rect y="222" width="112" height="18" fill="#070b16" />
          <circle cx="22" cy="231" r="2.5" fill="#6558F5" />
          <circle cx="45" cy="231" r="2.5" fill="#4a5675" />
          <circle cx="68" cy="231" r="2.5" fill="#4a5675" />
          <circle cx="90" cy="231" r="2.5" fill="#4a5675" />
        </g>
      </g>
    </svg>
  );
}
