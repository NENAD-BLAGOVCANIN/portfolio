import * as React from "react"
import Link from "next/link"
import { cva, type VariantProps } from "class-variance-authority"
import type { LucideIcon } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * One line of a menu that is laid out in the page rather than in a popover -
 * the mobile navigation, mainly. The dropdown has `DropdownMenuItem` for the
 * same job, and the two are deliberately styled alike.
 */
const menuRowVariants = cva(
  "flex w-full cursor-pointer items-center gap-2 rounded-md px-2 py-2.5 text-left text-sm font-medium transition-colors outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "hover:bg-accent [&_svg]:text-muted-foreground",
        danger: "text-destructive hover:bg-destructive/10",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
)

interface MenuRowProps
  extends Omit<React.ComponentProps<"button">, "type">,
    VariantProps<typeof menuRowVariants> {
  icon?: LucideIcon
  /** Makes the row a link. Without one it is a button. */
  href?: string
  /** Opens the link in a new tab, for a destination outside this site. */
  external?: boolean
}

function MenuRow({
  icon: Icon,
  href,
  external = false,
  variant,
  className,
  children,
  ...props
}: MenuRowProps) {
  const content = (
    <>
      {Icon && <Icon />}
      {children}
    </>
  )

  const classes = cn(menuRowVariants({ variant }), className)

  if (href && external) {
    return (
      <a
        data-slot="menu-row"
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
        {...(props as React.ComponentProps<"a">)}
      >
        {content}
      </a>
    )
  }

  if (href) {
    return (
      <Link
        data-slot="menu-row"
        href={href}
        className={classes}
        {...(props as React.ComponentProps<"a">)}
      >
        {content}
      </Link>
    )
  }

  return (
    <button data-slot="menu-row" type="button" className={classes} {...props}>
      {content}
    </button>
  )
}

export { MenuRow }
