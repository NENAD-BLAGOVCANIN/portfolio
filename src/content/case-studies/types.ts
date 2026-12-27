import type { Localized } from "@/content/localized";
import type { Screenshot } from "@/content/screenshots";

/** A project written up in depth, rendered at `/projects/<slug>`. */
export interface CaseStudy {
  slug: string;
  title: string;
  /** A short state shown beside the title, e.g. "In private development". */
  status?: Localized;
  summary: Localized;
  /** The lead picture: a screenshot, 1200 x 710. */
  hero: Screenshot;
  links: { label: Localized; href: string }[];
  /** Role, timeline, platforms: a row of label and value. */
  meta: { label: Localized; value: Localized }[];
  /** Headline figures. Keep them true: every one should come from the code. */
  stats: { value: string; label: Localized }[];
  /** The opening: why the thing exists. */
  intro: { title: Localized; paragraphs: Localized[] };
  /** The parts of the product, one card each. */
  surfaces: { name: string; who: Localized; body: Localized; stack: string }[];
  /** A drawn architecture diagram, by name; see `components/case-study`. */
  diagram?: "taskcivic" | "blokpilot";
  /** Groups of desktop screenshots, 1200 x 710 in shape, each its own section. */
  galleries?: {
    title: Localized;
    intro?: Localized;
    /** Two to a row; a `wide` one takes the whole row. */
    images: { image: Screenshot; alt: Localized; caption: Localized; wide?: boolean }[];
  }[];
  /** Phone screenshots, portrait. */
  screens?: { image: Screenshot; alt: Localized }[];
  /** The decisions worth explaining, with the cost where there was one. */
  decisions: { title: Localized; body: Localized; tradeoff?: Localized }[];
  stack: { label: Localized; items: string[] }[];
}
