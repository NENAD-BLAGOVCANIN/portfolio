import type { MetadataRoute } from "next";

import { siteConfig } from "@/config/site";

/**
 * The pages search engines should list, served at `/sitemap.xml`: everything
 * in the nav but the projects, which `next.config.ts` keeps out of search.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return siteConfig.nav
    .filter(({ key }) => key !== "projects")
    .map(({ href }) => ({ url: new URL(href, siteConfig.url).href }));
}
