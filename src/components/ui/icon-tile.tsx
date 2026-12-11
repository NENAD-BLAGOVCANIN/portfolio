import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import type { LucideIcon } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * The rounded tile an icon sits in at the top of a card.
 *
 * Flat fills, not gradients. A gradient on a 56px tile is read as texture
 * rather than colour, and sixteen of them in a grid is the loudest thing on
 * the page - louder than the headings they sit under.
 *
 * `soft` is a tint and is the one to reach for: it lets the icon identify a
 * card without competing with it. `solid` is a saturated fill for the rare
 * tile that has to carry on its own. The tones are a fixed palette either
 * way, so a new section picks one rather than inventing a colour.
 */
const iconTileVariants = cva("flex shrink-0 items-center justify-center", {
  variants: {
    tone: {
      emerald: "",
      blue: "",
      purple: "",
      amber: "",
      orange: "",
      rose: "",
      pink: "",
      muted: "",
      /** The brand colour, for the one tile that is the point of its section. */
      brand: "",
    },
    variant: {
      solid: "text-white",
      soft: "",
    },
    size: {
      // The radius steps with the tile, so a small tile doesn't read as round
      // and a large one doesn't read as a square with clipped corners.
      sm: "size-9 rounded-lg [&_svg]:size-4.5",
      md: "size-10 rounded-lg [&_svg]:size-5",
      lg: "size-11 rounded-xl [&_svg]:size-5.5",
      xl: "size-12 rounded-xl [&_svg]:size-6",
    },
  },
  compoundVariants: [
    { variant: "solid", tone: "emerald", class: "bg-emerald-600" },
    { variant: "solid", tone: "blue", class: "bg-blue-600" },
    { variant: "solid", tone: "purple", class: "bg-purple-600" },
    { variant: "solid", tone: "amber", class: "bg-amber-600" },
    { variant: "solid", tone: "orange", class: "bg-orange-600" },
    { variant: "solid", tone: "rose", class: "bg-rose-600" },
    { variant: "solid", tone: "pink", class: "bg-pink-600" },
    { variant: "solid", tone: "muted", class: "bg-muted text-muted-foreground" },
    { variant: "solid", tone: "brand", class: "bg-brand text-brand-foreground" },
    { variant: "soft", tone: "emerald", class: "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300" },
    { variant: "soft", tone: "blue", class: "bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300" },
    { variant: "soft", tone: "purple", class: "bg-purple-50 text-purple-700 dark:bg-purple-950/60 dark:text-purple-300" },
    { variant: "soft", tone: "amber", class: "bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300" },
    { variant: "soft", tone: "orange", class: "bg-orange-50 text-orange-700 dark:bg-orange-950/60 dark:text-orange-300" },
    { variant: "soft", tone: "rose", class: "bg-rose-50 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300" },
    { variant: "soft", tone: "pink", class: "bg-pink-50 text-pink-700 dark:bg-pink-950/60 dark:text-pink-300" },
    { variant: "soft", tone: "muted", class: "bg-muted text-muted-foreground" },
    { variant: "soft", tone: "brand", class: "bg-brand/10 text-brand" },
  ],
  defaultVariants: {
    tone: "brand",
    variant: "soft",
    size: "lg",
  },
})

/** The palette a card and its tile take their colour from. */
export type IconTone = NonNullable<VariantProps<typeof iconTileVariants>["tone"]>

interface IconTileProps
  extends React.ComponentProps<"div">,
    VariantProps<typeof iconTileVariants> {
  icon: LucideIcon
}

function IconTile({
  icon: Icon,
  tone,
  variant,
  size,
  className,
  ...props
}: IconTileProps) {
  return (
    <div
      data-slot="icon-tile"
      className={cn(iconTileVariants({ tone, variant, size }), className)}
      {...props}
    >
      {/* Lighter than the default 2: at 20-24px a 2px stroke reads as a
          filled blob rather than a drawn icon. */}
      <Icon strokeWidth={1.75} />
    </div>
  )
}

export { IconTile, iconTileVariants }
