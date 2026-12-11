import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/ui/section";
import { Typography } from "@/components/ui/typography";
import { siteConfig } from "@/config/site";

export function Hero() {
  return (
    <Section id="about" size="xl">
      <div className="mx-auto flex flex-col items-center text-center">
        <Badge variant="secondary" className="mb-6">
          Software developer
        </Badge>

        <Typography variant="h1" align="center" className="text-balance">
          Hi, I&apos;m{" "}
          <Typography as="span" variant="h1" color="brand">
            {siteConfig.name}
          </Typography>
          .
        </Typography>

        <Typography variant="lead" color="secondary" align="center" className="mt-6 text-pretty">
          {siteConfig.description}
        </Typography>

        {/* The icon goes inside the Link: `asChild` passes the caller's own
            element through and drops the icon props. */}
        <div className="mt-8 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
          <Button size="lg" asChild>
            <Link href="/#projects">
              View projects
              <ArrowRight />
            </Link>
          </Button>
          <Button size="lg" variant="secondary" asChild>
            <Link href="/#contact">Get in touch</Link>
          </Button>
        </div>
      </div>
    </Section>
  );
}
