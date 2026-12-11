import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

// Static pages only for now. Fixtures, TV guide, devices and help get their own
// generated sitemaps once their data sources are connected, each with a real lastModified.
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: `${site.url}/` }];
}
