import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        // Private areas. /design-preview is NOT listed here on purpose: it carries a
        // noindex meta tag, and blocking it would stop crawlers from seeing that tag.
        disallow: ["/account", "/checkout", "/api/"],
      },
    ],
    sitemap: `${siteConfig.url}/sitemap.xml`,
  };
}
