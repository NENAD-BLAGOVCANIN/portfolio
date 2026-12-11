import { useTranslations } from "next-intl";

import { ExperienceList } from "@/components/experience/experience-list";
import { SeeAllLink } from "@/components/sections/see-all-link";
import { Section, SectionHeader } from "@/components/ui/section";
import { experience } from "@/content/experience";

export function ExperienceHighlights() {
  const t = useTranslations("home.experience");

  return (
    <Section id="experience" background="muted">
      <SectionHeader title={t("title")} description={t("description")} />
      <ExperienceList entries={experience.slice(0, 3)} compact className="mx-auto max-w-4xl" />
      <SeeAllLink href="/experience">{t("seeAll")}</SeeAllLink>
    </Section>
  );
}
