import * as React from "react"
import Link from "next/link"
import { cva, type VariantProps } from "class-variance-authority"
import { ArrowRight, type LucideIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import { IconTile, type IconTone } from "@/components/ui/icon-tile"
import { Typography } from "@/components/ui/typography"
import { cn } from "@/lib/utils"

/**
 * One thing the site does, or one kind of thing it handles: an icon, a title,
 * a line of copy and sometimes a way in.
 *
 * Deliberately not a `"use client"` module: a section that only needs a link
 * renders it on the server, and a section that passes an `onClick` is a client
 * component itself, which pulls this into the client bundle with it.
 *
 * Every card grid on the landing page is built from this, so a section chooses
 * a surface and a size rather than restating a border and a background that
 * then drift apart from the section next to it.
 *
 * The card's *surface* is always neutral. Colour on this page belongs to two
 * things - the brand, and state - and a grid of eight cards
 * in eight tinted gradients spent it on neither. The tone survives as the
 * icon's tint, which is enough to tell one card from another at a glance.
 */
const featureCardVariants = cva("transition-colors", {
  variants: {
    surface: {
      /** The default panel: opaque, on the page's hairline border. */
      card: "bg-card",
      /** A step quieter, for a grid sitting on a plain band. */
      muted: "bg-muted/40",
    },
    interactive: {
      true: "hover:border-foreground/20 hover:bg-accent/40",
      false: "",
    },
  },
  defaultVariants: {
    surface: "card",
    interactive: false,
  },
})

/**
 * Padding, tile size and type scale move together, so they travel as one prop.
 *
 * The titles sit a clear step below the section heading above them: a grid of
 * three 24px semibold headings read as three competing sections rather than as
 * the contents of one.
 */
const SIZES = {
  lg: { padding: "p-6 lg:p-7", tile: "xl", title: "h4", body: "body1" },
  default: { padding: "p-6", tile: "lg", title: "h5", body: "body2" },
  sm: { padding: "p-5", tile: "md", title: "h6", body: "body2" },
} as const

interface FeatureCardAction {
  label: string
  /** A link when given, a button when not. */
  href?: string
  onClick?: () => void
}

interface FeatureCardProps
  extends Omit<React.ComponentProps<"div">, "title">,
    VariantProps<typeof featureCardVariants> {
  icon: LucideIcon
  tone?: IconTone
  title: React.ReactNode
  description: React.ReactNode
  /** Set where something is not live yet, so the copy cannot oversell it. */
  badge?: React.ReactNode
  action?: FeatureCardAction
  size?: keyof typeof SIZES
  /** A saturated icon tile instead of the tint, for a card that stands alone. */
  solidIcon?: boolean
}

function FeatureCard({
  icon,
  tone = "brand",
  title,
  description,
  badge,
  action,
  surface,
  size = "default",
  interactive,
  solidIcon = false,
  className,
  ...props
}: FeatureCardProps) {
  const scale = SIZES[size]

  // A card you can act on reacts to the pointer; a card you cannot, doesn't.
  // The grid of categories has no action behind it, and lifting it on hover
  // was promising a click that never existed.
  const reacts = interactive ?? Boolean(action)

  return (
    <Card
      data-slot="feature-card"
      className={cn(
        // The padding is the card's own. `Card` brings `py-6` and the content
        // wrapper used to bring `p-8` on top of it, which is how these cards
        // ended up with 56px of air above the icon.
        "gap-4 py-0",
        scale.padding,
        featureCardVariants({ surface, interactive: reacts }),
        className,
      )}
      {...props}
    >
      <IconTile
        icon={icon}
        tone={tone}
        size={scale.tile}
        variant={solidIcon ? "solid" : "soft"}
      />

      <div className="space-y-2">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
          {/*
           * Always an <h3> - these cards sit under a section's <h2>, whatever
           * size their title is set at. Size is a visual decision; the heading
           * level is a structural one, and tying them together left the page
           * jumping h2 -> h4 -> h6 for a screen reader walking its outline.
           */}
          <Typography as="h3" variant={scale.title}>
            {title}
          </Typography>
          {badge && <Badge variant="secondary">{badge}</Badge>}
        </div>

        <Typography variant={scale.body} color="secondary">
          {description}
        </Typography>
      </div>

      {/*
       * One link treatment, in the brand colour. Colouring each card's action
       * to match its own icon gave the page eight different link colours and
       * taught a reader that green does not mean "this is the action".
       */}
      {action &&
        (action.href ? (
          <Link
            href={action.href}
            className="group/action inline-flex w-fit cursor-pointer items-center gap-1.5 text-sm font-medium text-brand transition-colors hover:text-brand/80"
          >
            {action.label}
            <ArrowRight className="size-4 transition-transform group-hover/action:translate-x-0.5" />
          </Link>
        ) : (
          <button
            type="button"
            onClick={action.onClick}
            className="group/action inline-flex w-fit cursor-pointer items-center gap-1.5 text-sm font-medium text-brand transition-colors hover:text-brand/80"
          >
            {action.label}
            <ArrowRight className="size-4 transition-transform group-hover/action:translate-x-0.5" />
          </button>
        ))}
    </Card>
  )
}

export { FeatureCard }
