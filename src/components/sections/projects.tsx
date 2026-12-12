import { useTranslations } from "next-intl";

import { ProjectGrid } from "@/components/projects/project-card";
import { HomeSection } from "@/components/sections/home-section";
import { projects } from "@/content/projects";

/** The home page's featured projects; everything is on /projects. */
export function Projects() {
  const t = useTranslations("home.projects");

  return (
    <HomeSection id="projects" band title={t("title")} seeAll={{ href: "/projects", label: t("seeAll") }}>
      <ProjectGrid projects={projects.filter((project) => project.featured).slice(0, 3)} />
    </HomeSection>
  );
}
