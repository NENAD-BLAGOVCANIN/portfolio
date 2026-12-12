import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Typography } from "@/components/ui/typography";
import { cn } from "@/lib/utils";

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
  band,
  children,
}: {
  id: string;
  /**
   * Set the section on a full-width band: lines across the whole window and
   * the dotted texture of the closing call to action, to break up the page.
   */
  band?: boolean;
  title: React.ReactNode;
  seeAll?: { href: string; label: React.ReactNode };
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      className={cn(
        "scroll-mt-24 border-t",
        band ? "home-band relative overflow-hidden border-b bg-muted/30" : "[.home-band+&]:border-t-0",
      )}
    >
      {band && (
        <div
          aria-hidden
          className="absolute inset-0 bg-[radial-gradient(circle,var(--border)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:linear-gradient(to_bottom,transparent,black_20%,black_80%,transparent)]"
        />
      )}
      <Container className={cn(band && "relative")}>
        {/*
          Sections are divided by full-width lines. A band draws one below it
          too, so the section after a band leaves out its own.
        */}
        <div className="py-16 lg:py-24">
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
