import { useTranslations } from "next-intl";

import { ProjectGrid } from "@/components/projects/project-card";
import { SeeAllLink } from "@/components/sections/see-all-link";
import { Section, SectionHeader } from "@/components/ui/section";
import { projects } from "@/content/projects";

/** The home page's featured projects; everything is on /projects. */
export function Projects() {
  const t = useTranslations("home.projects");

  return (
    <Section id="projects">
      <SectionHeader title={t("title")} description={t("description")} />
      <ProjectGrid projects={projects.filter((project) => project.featured).slice(0, 3)} />
      <SeeAllLink href="/projects">{t("seeAll")}</SeeAllLink>
    </Section>
  );
}
