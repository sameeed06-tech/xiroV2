import type { MetadataRoute } from "next";
import { publicRoutes } from "@/lib/routes";
import { absoluteUrl } from "@/lib/seo";

/**
 * Sitemap built from the public route registry (src/lib/routes.ts).
 * Dynamic sections (channels, TV guide, devices, help) will add their own entries
 * once their data exists. Internal routes are never listed.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return publicRoutes.map((route) => ({
    url: absoluteUrl(route.path),
    ...(route.lastModified ? { lastModified: route.lastModified } : {}),
    ...(route.changeFrequency ? { changeFrequency: route.changeFrequency } : {}),
    ...(route.priority !== undefined ? { priority: route.priority } : {}),
  }));
}
