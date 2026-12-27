import { blokpilot } from "@/content/case-studies/blokpilot";
import { livesuit } from "@/content/case-studies/livesuit";
import { taskcivic } from "@/content/case-studies/taskcivic";
import type { CaseStudy } from "@/content/case-studies/types";

export type { CaseStudy } from "@/content/case-studies/types";

/** Every case study, each served at `/projects/<slug>`. */
export const caseStudies: CaseStudy[] = [blokpilot, taskcivic, livesuit];

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((study) => study.slug === slug);
}
