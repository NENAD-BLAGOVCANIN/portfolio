import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const nextConfig: NextConfig = {
  cacheComponents: true,
  /*
   * Search results for my name should show the main pages, not the projects,
   * which have sites of their own to be found by. `follow` keeps the links to
   * those sites counting. Don't also block these paths in a robots.txt: a
   * crawler that can't open a page never sees this header.
   */
  headers: async () =>
    ["/projects/:path*", "/colophon"].map((source) => ({
      source,
      headers: [{ key: "X-Robots-Tag", value: "noindex, follow" }],
    })),
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default withNextIntl(nextConfig);
