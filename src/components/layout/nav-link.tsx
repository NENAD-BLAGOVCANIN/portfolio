import * as React from "react"
import Link from "next/link"

import { cn } from "@/lib/utils"

/**
 * A link to a section of the site, in the header's navigation weight.
 *
 * Secondary text is `muted-foreground` here as everywhere else. It used to be
 * `foreground/80`, which is a second way of saying the same thing that lands
 * on a slightly different colour - and on a translucent header, an opacity on
 * top of an opacity.
 */
function NavLink({
  className,
  ...props
}: React.ComponentProps<typeof Link>) {
  return (
    <Link
      data-slot="nav-link"
      className={cn(
        "text-sm font-medium text-muted-foreground transition-colors hover:text-foreground",
        className,
      )}
      {...props}
    />
  )
}

export { NavLink }
