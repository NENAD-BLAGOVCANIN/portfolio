import * as React from "react";

import { Typography } from "@/components/ui/typography";
import { cn } from "@/lib/utils";

/**
 * A section of a `PageLayout` page (About, case studies): a heading, then its
 * content below. The heading is `h3`, one step under the page's own title on
 * the type scale.
 */
export function PageSection({
  id,
  title,
  className,
  children,
}: {
  /** An anchor to link to the section, e.g. `/about#stack`. */
  id?: string;
  title: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className={cn("scroll-mt-24 py-12", className)}>
      <Typography variant="h3" as="h2" className="mb-6">
        {title}
      </Typography>
      {children}
    </section>
  );
}
