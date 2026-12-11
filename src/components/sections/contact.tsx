import { ArrowUpRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Section, SectionHeader } from "@/components/ui/section";
import { siteConfig } from "@/config/site";

const github = siteConfig.socials[0];

export function Contact() {
  return (
    <Section id="contact" background="brand">
      <div className="flex flex-col items-center text-center">
        <SectionHeader
          tone="inverse"
          className="mb-8"
          title="Let's work together"
          description="Contact details coming soon."
        />
        <Button size="xl" variant="inverse" asChild>
          <a href={github.href} target="_blank" rel="noopener noreferrer">
            Find me on GitHub
            <ArrowUpRight />
          </a>
        </Button>
      </div>
    </Section>
  );
}
