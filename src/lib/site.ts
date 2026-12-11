/**
 * Central site configuration.
 * Values marked TODO are placeholders until the business confirms them.
 * Never replace a placeholder with invented details.
 */
export const siteConfig = {
  name: "XiroTV",
  url: "https://xirotv.co.uk",
  locale: "en_GB",
  language: "en-GB",
  defaultTitle: "XiroTV | Streaming TV for the UK",
  titleTemplate: "%s | XiroTV",
  // TODO(business): confirm final default description.
  defaultDescription:
    "XiroTV is a streaming TV service for the UK. Our new website is in development.",
  // TODO(business): registered company name, number and address once supplied.
  legalName: "[Company legal name to be confirmed]",
  // TODO(business): company registration number once supplied.
  companyNumber: "[Company number to be confirmed]",
  // TODO(business): confirm the final short brand description.
  brandDescription: "A streaming TV service for the UK. Our new website is in development.",
  copyrightYear: 2026,
  support: {
    // Public values: both appear in the page HTML anyway. Override per environment if needed.
    whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "447575850577",
    tidioKey: process.env.NEXT_PUBLIC_TIDIO_KEY || "n8sols0iazvjk7ax7bjedfqdkakrvjxw",
    // TODO(business): support email address once supplied.
    email: "",
  },
  // Add only accounts that actually exist.
  social: [] as { label: string; href: string }[],
} as const;

export type NavItem = { label: string; href: string };

export const primaryNav: NavItem[] = [
  { label: "Plans", href: "/plans" },
  { label: "Channels", href: "/channels" },
  { label: "TV guide", href: "/tv-guide" },
  { label: "Devices", href: "/devices" },
  { label: "Help", href: "/help" },
];

export const primaryCta: NavItem = { label: "Get started", href: "/plans" };

export function whatsappHref(message = "Hi XiroTV, I have a question.") {
  const number = siteConfig.support.whatsappNumber.replace(/\D/g, "");
  if (!number) return undefined;
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export const footerNav: { title: string; links: NavItem[] }[] = [
  {
    title: "Service",
    links: [
      { label: "Plans", href: "/plans" },
      { label: "Channels", href: "/channels" },
      { label: "TV guide", href: "/tv-guide" },
      // TODO(business): add Catch-up and Recording pages once those features are confirmed.
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Help centre", href: "/help" },
      { label: "Device setup", href: "/devices" },
      { label: "Live chat and WhatsApp", href: "/help#contact" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About XiroTV", href: "/about" },
      { label: "Contact us", href: "/contact" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy policy", href: "/legal/privacy" },
      { label: "Terms of service", href: "/legal/terms" },
      { label: "Refund policy", href: "/legal/refunds" },
      { label: "Cookie policy", href: "/legal/cookies" },
    ],
  },
];
