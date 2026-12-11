export const site = {
  name: "Xirotv",
  url: "https://www.xirotv.co.uk",
  description:
    "Licensed live TV, catch-up and cloud recording for the UK, plus a daily guide to what's on and where to watch.",
  // Public values: both appear in the page HTML anyway. Override per environment if needed.
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "447575850577",
  tidioKey: process.env.NEXT_PUBLIC_TIDIO_KEY || "n8sols0iazvjk7ax7bjedfqdkakrvjxw",
};

export const mainNav = [
  { label: "Plans", href: "/plans" },
  { label: "Channels", href: "/channels" },
  { label: "TV guide", href: "/tv-guide" },
  { label: "Football", href: "/football-on-tv-today" },
  { label: "Devices", href: "/devices" },
  { label: "Help", href: "/help" },
];

export const footerNav = [
  {
    title: "Watch",
    links: [
      { label: "Plans", href: "/plans" },
      { label: "Channels", href: "/channels" },
      { label: "Catch-up", href: "/features/catch-up" },
      { label: "Cloud recording", href: "/features/recording" },
      { label: "Multi-screen", href: "/features/multi-screen" },
    ],
  },
  {
    title: "Sport and TV",
    links: [
      { label: "Football on TV today", href: "/football-on-tv-today" },
      { label: "TV guide", href: "/tv-guide" },
      { label: "Where to watch", href: "/where-to-watch" },
      { label: "Compare services", href: "/compare" },
    ],
  },
  {
    title: "Help",
    links: [
      { label: "Help centre", href: "/help" },
      { label: "Devices", href: "/devices" },
      { label: "Service status", href: "/status" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Privacy", href: "/legal/privacy" },
      { label: "Terms", href: "/legal/terms" },
      { label: "Refunds", href: "/legal/refunds" },
      { label: "Cookies", href: "/legal/cookies" },
    ],
  },
];
