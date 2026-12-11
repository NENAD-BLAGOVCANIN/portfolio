import { ArrowUpRight } from "lucide-react";
import { useTranslations } from "next-intl";

import { Button } from "@/components/ui/button";
import { Section, SectionHeader } from "@/components/ui/section";
import { siteConfig } from "@/config/site";

const github = siteConfig.socials[0];

export function Contact() {
  const t = useTranslations("home.contact");

  return (
    <Section id="contact" background="brand">
      <div className="flex flex-col items-center text-center">
        <SectionHeader
          tone="inverse"
          className="mb-8"
          title={t("title")}
          description={t("description")}
        />
        <Button size="xl" variant="inverse" asChild>
          <a href={github.href} target="_blank" rel="noopener noreferrer">
            {t("github")}
            <ArrowUpRight />
          </a>
        </Button>
      </div>
    </Section>
  );
}
