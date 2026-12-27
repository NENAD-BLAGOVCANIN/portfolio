import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const nextConfig: NextConfig = {
  cacheComponents: true,
  images: {
    // 90 is for screenshots (`ThemedImage`): at 75 their small text goes soft.
    qualities: [75, 90],
    // The defaults, plus the widths screenshots are shown at, once and twice
    // over: 240 and 480 px in a row, 976 px on their own. A picture served at
    // its own width isn't scaled again, and blurred, by the browser.
    deviceSizes: [640, 750, 828, 960, 1080, 1200, 1920, 1952, 2048, 3840],
    imageSizes: [32, 48, 64, 96, 128, 240, 256, 384, 480],
  },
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
