import * as React from "react";

import { Badge } from "@/components/ui/badge";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/ui/page-header";
import { SiteShell } from "@/components/layout/site-shell";
import { cn } from "@/lib/utils";

interface PageLayoutProps {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  /** Buttons under the description. */
  actions?: React.ReactNode;
  children: React.ReactNode;
}

/**
 * The frame of every page other than the home page: a plain title and
 * subtitle at the top of the content, then the page itself. Always the full
 * `Container` width, so every page lines up with the header; cap a long
 * paragraph's measure inside the page rather than narrowing the page.
 */
export function PageLayout({
  eyebrow,
  title,
  description,
  actions,
  children,
}: PageLayoutProps) {
  return (
    <SiteShell>
      <main className="flex-1">
        <Container className="py-12 lg:py-16">
          {eyebrow && (
            <div className="mb-4 flex flex-wrap items-center gap-2">
              <Badge variant="secondary">{eyebrow}</Badge>
            </div>
          )}
          <PageHeader title={title} description={description} className="mb-10 max-w-2xl lg:mb-12">
            {actions && <div className="flex flex-wrap gap-2 pt-2">{actions}</div>}
          </PageHeader>
          {children}
        </Container>
      </main>
    </SiteShell>
  );
}

/**
 * Headings and paragraphs for a long page of prose - case studies, notes
 * and the like. The type scale is the site's own, applied to plain elements so the
 * content can be written as ordinary JSX.
 */
export function Prose({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "space-y-4 text-base leading-7 text-muted-foreground",
        "[&_h2]:mt-12 [&_h2]:scroll-mt-24 [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:leading-snug [&_h2]:tracking-display [&_h2]:text-foreground first:[&_h2]:mt-0",
        "[&_h3]:mt-8 [&_h3]:text-lg [&_h3]:font-semibold [&_h3]:leading-snug [&_h3]:text-foreground",
        "[&_ul]:list-disc [&_ul]:space-y-1.5 [&_ul]:pl-5 [&_ol]:list-decimal [&_ol]:space-y-1.5 [&_ol]:pl-5",
        "[&_a]:font-medium [&_a]:text-brand [&_a]:underline-offset-4 hover:[&_a]:underline",
        "[&_strong]:font-medium [&_strong]:text-foreground",
        "[&_:not(pre)>code]:rounded [&_:not(pre)>code]:bg-muted [&_:not(pre)>code]:px-1.5 [&_:not(pre)>code]:py-0.5 [&_:not(pre)>code]:font-mono [&_:not(pre)>code]:text-sm [&_:not(pre)>code]:text-foreground",
        className,
      )}
      {...props}
    />
  );
}
