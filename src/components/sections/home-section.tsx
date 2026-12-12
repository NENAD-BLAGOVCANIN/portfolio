import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Typography } from "@/components/ui/typography";

/**
 * A home-page section: a hairline above, the title on the left edge every
 * section shares, and the way through to the full page centred below it.
 *
 * Spacing steps up with each level of grouping, so each gap says which
 * things belong together:
 *   between items        48px (the lists' own rows)
 *   header -> content    48px / 64px lg  (and content -> "See all")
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
          <Typography variant="h2" className="mb-12 lg:mb-16">
            {title}
          </Typography>
          {children}
          {seeAll && (
            <div className="mt-12 flex justify-center lg:mt-16">
              <Button variant="secondary" size="lg" asChild>
                <Link href={seeAll.href} className="group">
                  {seeAll.label}
                  <ArrowRight className="transition-transform group-hover:translate-x-0.5" />
                </Link>
              </Button>
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
