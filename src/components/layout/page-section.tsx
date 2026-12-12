import * as React from "react";

import { Typography } from "@/components/ui/typography";
import { cn } from "@/lib/utils";

/**
 * A section of a `PageLayout` page (About, case studies): a heading, then its
 * content below. The heading is `h3`, one step under the page's own title on
 * the type scale.
 */
export function PageSection({
  title,
  className,
  children,
}: {
  title: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section className={cn("py-12", className)}>
      <Typography variant="h3" as="h2" className="mb-6">
        {title}
      </Typography>
      {children}
    </section>
  );
}
