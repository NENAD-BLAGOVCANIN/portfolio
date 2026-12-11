import * as React from "react"

import { Skeleton } from "@/components/ui/skeleton"
import { Typography } from "@/components/ui/typography"
import { cn } from "@/lib/utils"

interface StatProps extends React.ComponentProps<"div"> {
  label: React.ReactNode
  /** Null while the figure is in flight, which is how the stat knows to wait. */
  value: string | null
}

/**
 * A headline figure with its label.
 *
 * The figure is set in the `display` variant, which carries tabular numerals -
 * so a row of stats keeps its rhythm whatever the numbers happen to be.
 *
 * The label is ours, so it is on screen from the first paint; only the figure
 * has to wait, and it holds its line height while it does.
 */
function Stat({ label, value, className, ...props }: StatProps) {
  return (
    <div
      data-slot="stat"
      className={cn(
        // One line per stat on a phone - figure, then label beside it - and a
        // stacked column from `sm` up. Three side by side on a 390px screen
        // leaves each about 100px, which the labels wrap awkwardly into.
        "flex min-w-0 items-baseline gap-2 sm:block sm:space-y-0.5",
        className,
      )}
      {...props}
    >
      {value === null ? (
        // Matches the rendered height of the figure it stands in for, so the
        // row does not reflow when the number lands.
        <Skeleton className="h-7 w-20 sm:h-[38px] sm:w-24" />
      ) : (
        <Typography variant="display">{value}</Typography>
      )}
      <Typography variant="body2" color="secondary">
        {label}
      </Typography>
    </div>
  )
}

export { Stat }
