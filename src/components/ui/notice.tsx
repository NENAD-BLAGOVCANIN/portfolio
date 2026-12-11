import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import type { LucideIcon } from "lucide-react"

import { Typography } from "@/components/ui/typography"
import { cn } from "@/lib/utils"

/**
 * A quiet inline message beside or above a form - what is about to happen,
 * rather than something that went wrong.
 */
const noticeVariants = cva("flex gap-3 rounded-lg border bg-muted/40 px-4 py-3", {
  variants: {
    variant: {
      default: "",
      /** Dashed: a state that is fine but could be improved on. */
      dashed: "border-dashed",
    },
    align: {
      start: "items-start",
      center: "items-center",
    },
  },
  defaultVariants: {
    variant: "default",
    align: "center",
  },
})

interface NoticeProps
  extends React.ComponentProps<"div">,
    VariantProps<typeof noticeVariants> {
  /** Shown before the text. Sized and coloured to match the copy. */
  icon?: LucideIcon
  /** Anything richer than an icon in the same slot, such as an avatar. */
  leading?: React.ReactNode
}

function Notice({
  icon: Icon,
  leading,
  variant,
  align,
  className,
  children,
  ...props
}: NoticeProps) {
  return (
    <div
      data-slot="notice"
      className={cn(noticeVariants({ variant, align }), className)}
      {...props}
    >
      {leading}
      {Icon && (
        <Icon
          className={cn(
            "size-4 shrink-0 text-muted-foreground",
            align === "start" && "mt-0.5",
          )}
        />
      )}
      <Typography as="div" variant="body2" color="secondary">
        {children}
      </Typography>
    </div>
  )
}

export { Notice }
