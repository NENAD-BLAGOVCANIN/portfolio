import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { Container } from "@/components/ui/container"
import { Typography } from "@/components/ui/typography"
import { cn } from "@/lib/utils"

/**
 * A band across the page, with the backgrounds the landing page alternates
 * between and the vertical rhythms it uses.
 *
 * The container is part of it: every section had the same one, and repeating
 * it was how they drifted apart.
 *
 * Two backgrounds, not six. The old set was four near-identical vertical
 * gradients - `background` to `background/50` and back - which on a white page
 * fade between white and white. What they cost was the edge: you could not see
 * where one section ended and the next began. A flat band with a hairline at
 * its edge does the separating that the gradients were meant to do.
 */
const sectionVariants = cva("w-full scroll-mt-24", {
  variants: {
    background: {
      /** The page's own background. */
      default: "",
      /** A quiet band, fenced off by a hairline top and bottom. */
      muted: "border-y bg-muted/40",
      /** A full-bleed brand band - pair it with the `inverse` button variant. */
      brand: "bg-brand",
    },
    size: {
      default: "py-16 lg:py-20",
      lg: "py-20 lg:py-24",
      xl: "py-24 lg:py-28",
    },
  },
  defaultVariants: {
    background: "default",
    size: "default",
  },
})

interface SectionProps
  extends React.ComponentProps<"section">,
    VariantProps<typeof sectionVariants> {
  /** Escape hatch for a section that has to lay its own container out. */
  bare?: boolean
}

function Section({
  background,
  size,
  bare = false,
  className,
  children,
  ...props
}: SectionProps) {
  return (
    <section
      data-slot="section"
      className={cn(sectionVariants({ background, size }), className)}
      {...props}
    >
      {bare ? children : <Container>{children}</Container>}
    </section>
  )
}

// `title` is a React node here, not the DOM attribute of the same name.
interface SectionHeaderProps extends Omit<React.ComponentProps<"div">, "title"> {
  title: React.ReactNode
  description?: React.ReactNode
  align?: "center" | "start"
  /** Light type, for a header sitting on the brand band. */
  tone?: "default" | "inverse"
}

/** The heading and standfirst every section opens with. */
function SectionHeader({
  title,
  description,
  align = "center",
  tone = "default",
  className,
  ...props
}: SectionHeaderProps) {
  const centered = align === "center"
  const inverse = tone === "inverse"

  return (
    <div
      data-slot="section-header"
      className={cn(
        "mb-10 space-y-4 lg:mb-14",
        // A measure, not a width: a standfirst that runs the full page is
        // hard to track back to the start of the next line.
        centered && "mx-auto max-w-2xl text-center",
        className,
      )}
      {...props}
    >
      <Typography
        variant="h2"
        align={centered ? "center" : "left"}
        // Takes the band's own foreground token rather than a hardcoded
        // white, so the brand band reads correctly in dark mode too.
        color={inverse ? "inherit" : "default"}
        className={cn(inverse && "text-brand-foreground")}
      >
        {title}
      </Typography>

      {description && (
        <Typography
          variant="lead"
          align={centered ? "center" : "left"}
          color={inverse ? "inherit" : "secondary"}
          className={cn(inverse && "text-brand-foreground/85")}
        >
          {description}
        </Typography>
      )}
    </div>
  )
}

export { Section, SectionHeader, sectionVariants }
