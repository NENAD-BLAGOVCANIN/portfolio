import * as React from "react"
import Link from "next/link"

import { cn } from "@/lib/utils"

/**
 * A link inside a sentence. A `Button` with the `link` variant is a control
 * that happens to look like a link; this is the other way round, and it sits
 * on the text baseline where prose expects it.
 */
function TextLink({ className, ...props }: React.ComponentProps<typeof Link>) {
  return (
    <Link
      data-slot="text-link"
      className={cn(
        "font-medium text-brand underline-offset-4 hover:underline",
        className,
      )}
      {...props}
    />
  )
}

export { TextLink }
