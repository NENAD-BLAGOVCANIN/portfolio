import { useTranslations } from "next-intl";

import { ExperienceList } from "@/components/experience/experience-list";
import { HomeSection } from "@/components/sections/home-section";
import { experience } from "@/content/experience";

export function ExperienceHighlights() {
  const t = useTranslations("home.experience");

  return (
    <HomeSection id="experience" title={t("title")} seeAll={{ href: "/experience", label: t("seeAll") }}>
      <ExperienceList
        entries={experience.slice(0, 3)}
        compact
        className="border-y-0 [&>li:first-child]:pt-0 [&>li:last-child]:pb-0"
      />
    </HomeSection>
  );
}
