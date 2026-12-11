import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Slot } from "radix-ui"
import type { LucideIcon } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * The vocabulary every action on the site is written in. Pick the variant that
 * matches the *role* of the action and let it carry the styling:
 *
 *   primary    the one thing this screen is for - Contact me, Send message
 *   secondary  a real alternative beside it - Sign in, Cancel, Back
 *   danger     an action that takes something away - Sign out, Delete
 *   ghost      no chrome until you touch it: icon buttons, toolbars, menus
 *   link       an action that reads as prose. For a link inside a sentence
 *              reach for `TextLink` instead, which sits on the baseline
 *   inverse    for the brand-coloured band, where the rest would disappear
 *
 * There is deliberately one secondary, not an outlined one and a filled one:
 * two ways to say "the other option" is how a page ends up with both. If a new
 * action seems to need a seventh variant, it probably needs one of these six.
 */
const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all cursor-pointer disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
  {
    variants: {
      variant: {
        brand: "bg-brand text-brand-foreground hover:bg-brand/90",
        primary: "bg-primary text-primary-foreground hover:bg-primary/90",
        secondary:
          "border bg-background hover:bg-accent hover:text-accent-foreground dark:bg-input/30 dark:border-input dark:hover:bg-input/50",
        danger:
          "border border-destructive/30 text-destructive hover:bg-destructive/10 hover:text-destructive",
        ghost:
          "hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50",
        link: "text-brand underline-offset-4 hover:underline",
        /*
         * Takes the page background rather than a literal white: on the
         * brand band in dark mode, `hover:bg-brand-foreground` resolved to
         * near-black and the button flipped colour under the pointer.
         */
        inverse:
          "bg-background text-brand shadow-sm hover:bg-background/90",
      },
      size: {
        default: "h-9 px-4 py-2 has-[>svg]:px-3",
        xs: "h-6 gap-1 rounded-md px-2 text-xs has-[>svg]:px-1.5 [&_svg:not([class*='size-'])]:size-3",
        sm: "h-8 rounded-md gap-1.5 px-3 has-[>svg]:px-2.5",
        lg: "h-10 rounded-md px-6 has-[>svg]:px-4",
        /** The size a landing-page call to action is set at. */
        xl: "h-12 rounded-md px-8 text-base has-[>svg]:px-6",
        icon: "size-9",
        "icon-xs": "size-6 rounded-md [&_svg:not([class*='size-'])]:size-3",
        "icon-sm": "size-8",
        "icon-lg": "size-10",
      },
    },
    defaultVariants: {
      variant: "brand",
      size: "default",
    },
  }
)

function Button({
  className,
  variant = "brand",
  size = "default",
  asChild = false,
  icon: Icon,
  iconPosition = "left",
  children,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
    icon?: LucideIcon
    iconPosition?: "left" | "right"
  }) {
  const Comp = asChild ? Slot.Root : "button"

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    >
      {/* Slot takes a single child, and the three slots below are an array
          whatever the icon props say - so `asChild` passes the caller's own
          element straight through, icons and all. */}
      {asChild ? (
        children
      ) : (
        <>
          {Icon && iconPosition === "left" && <Icon />}
          {children}
          {Icon && iconPosition === "right" && <Icon />}
        </>
      )}
    </Comp>
  )
}

export { Button, buttonVariants }
