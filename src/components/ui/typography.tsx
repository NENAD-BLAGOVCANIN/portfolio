import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/**
 * The site's type scale. Every piece of text on the site is one of these.
 *
 * Four rules hold it together:
 *
 *  - **Weight stops at semibold.** Heavier headings read as shouting at these
 *    sizes; hierarchy is carried by size and colour instead.
 *  - **Each level is visibly smaller than the one above it.** The scale steps
 *    48 / 36 / 30 / 24 / 20 / 18 / 16, and no two levels are allowed to meet
 *    at the top of their range - a section heading that grows into the hero's
 *    size on a wide screen leaves the page with two h1s and no hierarchy.
 *  - **Tracking follows size, not importance.** Display sizes are tracked in;
 *    anything at or below 20px stays at normal tracking, where negative
 *    tracking only costs legibility.
 *  - **Every variant states its own line height.** Tailwind's font-size
 *    utilities each ship a different default leading, so a scale that leaves
 *    it unsaid ends up with headings at 1.0 sitting next to headings at 1.33.
 *    Three bands: display type is tight (1.1-1.2), headings are snug (~1.3),
 *    and anything you actually read is relaxed (1.5-1.75).
 */
const typographyVariants = cva("text-foreground", {
  variants: {
    variant: {
      // Display - set tight, tracked in, and never bolder than semibold.
      /** The hero, and nothing else on a page. Tops out at 48px. */
      h1: "scroll-m-20 text-4xl font-semibold tracking-display leading-[1.1] lg:text-5xl",
      /** A section heading. Deliberately one step below `h1` at every width. */
      h2: "scroll-m-20 text-3xl font-semibold tracking-display leading-[1.15] lg:text-4xl",
      /** A page's own title, below the landing page's section headings. */
      pageTitle:
        "scroll-m-20 text-3xl font-semibold tracking-display leading-tight",
      /** A headline figure. Tabular, so a row of them keeps its rhythm. */
      display:
        "text-2xl font-semibold tracking-display tabular-nums leading-tight sm:text-3xl",

      // Headings - snug, so a two-line heading still reads as one block.
      h3: "scroll-m-20 text-2xl font-semibold tracking-display leading-snug",
      h4: "scroll-m-20 text-xl font-semibold leading-snug",
      h5: "scroll-m-20 text-lg font-semibold leading-snug",
      h6: "scroll-m-20 text-base font-semibold leading-snug",
      /** `h5`'s weight where the thing being named is not a heading - a
       *  wordmark, a total - so it renders as a span rather than an <h5>. */
      large: "text-lg font-semibold leading-snug",
      /** A figure inline in a row, at `large`'s size. */
      metric: "text-lg font-semibold tabular-nums leading-snug",

      // Prose - relaxed enough to read a paragraph in.
      /** A standfirst under a heading. Steps up on wide screens only. */
      lead: "text-lg leading-relaxed lg:text-xl",
      body1: "text-base leading-7",
      body2: "text-sm leading-6",
      subtitle1: "text-base font-medium leading-7",
      subtitle2: "text-sm font-medium leading-6",

      // Labels and asides - one or two lines, never a paragraph.
      small: "text-sm font-medium leading-5",
      caption: "text-xs leading-5",
      overline: "text-xs font-medium uppercase tracking-wider leading-5",

      quote: "mt-6 border-l-2 pl-6 text-base italic leading-7",
      code: "relative rounded bg-muted px-[0.3rem] py-[0.2rem] font-mono text-sm font-semibold",
    },
    color: {
      default: "text-foreground",
      brand: "text-brand",
      secondary: "text-muted-foreground",
      success: "text-brand",
      warning: "text-amber-600 dark:text-amber-400",
      destructive: "text-destructive",
      info: "text-brand",
      muted: "text-muted-foreground",
      accent: "text-accent-foreground",
      /** Inherits from whatever the text sits on - a coloured band, a button. */
      inherit: "text-inherit",
    },
    align: {
      left: "text-left",
      center: "text-center",
      right: "text-right",
      justify: "text-justify",
    },
  },
  compoundVariants: [
    /*
     * An aside is secondary by default, but only by default: stating the
     * colour inside the variant is what made `caption` with an explicit
     * `color` depend on class order to come out right.
     */
    {
      variant: "caption",
      color: "default",
      className: "text-muted-foreground",
    },
    {
      variant: "overline",
      color: "default",
      className: "text-muted-foreground",
    },
    {
      variant: "lead",
      align: "center",
      className: "max-w-2xl mx-auto",
    },
  ],
  defaultVariants: {
    variant: "body1",
    color: "default",
    align: "left",
  },
});

type TypographyVariants = VariantProps<typeof typographyVariants>;

type TypographyProps<T extends React.ElementType> = TypographyVariants & {
  /**
   * The element (or component) to render. Defaults to the one that matches
   * the variant - a heading for `h2`, a paragraph for prose.
   */
  as?: T;
} & Omit<React.ComponentPropsWithoutRef<T>, keyof TypographyVariants | "as">;

/**
 * Polymorphic on purpose: a footer link and a form label are still text, and
 * should take their size and leading from this scale rather than restating it.
 */
function Typography<T extends React.ElementType = "p">({
  as,
  className,
  variant,
  color,
  align,
  ...props
}: TypographyProps<T>) {
  const Component = (as || getDefaultElement(variant)) as React.ElementType;

  return (
    <Component
      data-slot="typography"
      className={cn(typographyVariants({ variant, color, align, className }))}
      {...props}
    />
  );
}

function getDefaultElement(
  variant: TypographyVariants["variant"],
): React.ElementType {
  switch (variant) {
    case "h1":
      return "h1";
    case "h2":
    case "pageTitle":
      return "h2";
    case "h3":
      return "h3";
    case "h4":
      return "h4";
    case "h5":
      return "h5";
    case "h6":
      return "h6";
    case "quote":
      return "blockquote";
    case "code":
      return "code";
    default:
      return "p";
  }
}

export { Typography, typographyVariants };
