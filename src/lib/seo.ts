import type { Metadata } from "next";
import { siteConfig } from "./site";

type PageSeo = {
  title?: string;
  description?: string;
  /** Path beginning with "/". Used for the canonical URL and Open Graph URL. */
  path: string;
  noIndex?: boolean;
};

/** Build per-page metadata with a self-referencing canonical URL. */
export function pageMetadata({ title, description, path, noIndex }: PageSeo): Metadata {
  const desc = description ?? siteConfig.defaultDescription;
  return {
    // Omit title when unset so the layout default applies (an explicit undefined removes it).
    ...(title ? { title } : {}),
    description: desc,
    alternates: { canonical: path },
    openGraph: {
      title: title ?? siteConfig.defaultTitle,
      description: desc,
      url: path,
    },
    ...(noIndex ? { robots: { index: false, follow: false, nocache: true } } : {}),
  };
}

export const absoluteUrl = (path: string) => new URL(path, siteConfig.url).toString();

export function organizationJsonLd() {
  return {
    "@type": "Organization",
    "@id": `${siteConfig.url}/#organization`,
    name: siteConfig.name,
    url: siteConfig.url,
    // TODO: add logo, legalName and contactPoint once the real details exist.
  };
}

export function websiteJsonLd() {
  return {
    "@type": "WebSite",
    "@id": `${siteConfig.url}/#website`,
    url: siteConfig.url,
    name: siteConfig.name,
    inLanguage: siteConfig.language,
    publisher: { "@id": `${siteConfig.url}/#organization` },
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}
