import * as React from "react"

import { Typography } from "@/components/ui/typography"
import { cn } from "@/lib/utils"

// `title` is a React node here, not the DOM attribute of the same name.
interface PageHeaderProps extends Omit<React.ComponentProps<"div">, "title"> {
  title: React.ReactNode
  description?: React.ReactNode
}

/** The title block a page opens with, outside the landing sections. */
function PageHeader({
  title,
  description,
  className,
  children,
  ...props
}: PageHeaderProps) {
  return (
    <div data-slot="page-header" className={cn("space-y-3", className)} {...props}>
      <Typography variant="pageTitle">{title}</Typography>
      {/* `body1`, not `body2`: a 14px standfirst under a 30px title skips a
          step of the scale and reads as fine print rather than as the
          sentence that explains the page. */}
      {description && (
        <Typography variant="body1" color="secondary">
          {description}
        </Typography>
      )}
      {children}
    </div>
  )
}

export { PageHeader }
