import { cacheLife } from "next/cache";

import { siteConfig } from "@/config/site";

/**
 * Whole years since `siteConfig.careerStart`.
 *
 * Reading the clock in a Server Component is not allowed under Cache
 * Components without saying how fresh it must be. A year count only changes
 * once a year, so it is cached and recomputed daily.
 */
export async function getYearsOfExperience(): Promise<number> {
  "use cache";
  cacheLife("days");

  const [startYear, startMonth] = siteConfig.careerStart.split("-").map(Number);
  const now = new Date();
  const months = (now.getFullYear() - startYear) * 12 + (now.getMonth() + 1 - startMonth);
  return Math.max(0, Math.floor(months / 12));
}
