import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * The page gutter: one width, one side padding, for everything on the site.
 *
 * The header, the sections and the footer each used to set their own, and the
 * sections then capped their content again inside it - so on a wide screen the
 * header and footer ran to the edges while the content sat in a narrower
 * column, and nothing lined up vertically.
 */
function Container({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="container"
      className={cn("mx-auto w-full max-w-5xl px-6", className)}
      {...props}
    />
  )
}

export { Container }
