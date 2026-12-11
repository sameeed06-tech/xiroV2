/**
 * Registry of public, indexable routes. The sitemap is generated from this list,
 * so a page appears there only once it exists and has real content.
 * Internal routes (such as /design-preview) must never be added here.
 */
export type PublicRoute = {
  path: string;
  changeFrequency?: "daily" | "weekly" | "monthly" | "yearly";
  priority?: number;
  /** ISO date of the last meaningful content change. Leave unset rather than guess. */
  lastModified?: string;
};

export const publicRoutes: PublicRoute[] = [{ path: "/", changeFrequency: "weekly", priority: 1 }];
