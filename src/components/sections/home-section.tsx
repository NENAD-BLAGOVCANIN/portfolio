import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Container } from "@/components/ui/container";
import { Typography } from "@/components/ui/typography";

/**
 * A home-page section: a hairline above, the title on the left edge every
 * section shares, and the way through to the full page on the right.
 *
 * Spacing steps up with each level of grouping, so each gap says which
 * things belong together:
 *   between items        48px (the lists' own rows)
 *   header -> content    48px / 64px lg
 *   section padding      64px / 96px lg
 */
export function HomeSection({
  id,
  title,
  seeAll,
  children,
}: {
  id: string;
  title: React.ReactNode;
  seeAll?: { href: string; label: React.ReactNode };
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-24">
      <Container>
        {/* The hairline is on this inner box so it spans the content, not the gutter. */}
        <div className="border-t py-16 lg:py-24">
          <div className="mb-12 flex items-baseline justify-between gap-4 lg:mb-16">
            <Typography variant="h2">
              {title}
            </Typography>
            {seeAll && (
              <Link
                href={seeAll.href}
                className="group inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                {seeAll.label}
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            )}
          </div>
          {children}
        </div>
      </Container>
    </section>
  );
}
