import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Container } from "@/components/ui/container";
import { Typography } from "@/components/ui/typography";

/**
 * A home-page section: a hairline above, the title on the left edge every
 * section shares, and the way through to the full page on the right.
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
        <div className="border-t py-14 lg:py-16">
          <div className="mb-8 flex items-baseline justify-between gap-4">
            <Typography variant="h3" as="h2">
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
