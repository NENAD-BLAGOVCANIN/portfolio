import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import { PageLayout } from "@/components/layout/page-layout";
import { ProjectGrid } from "@/components/projects/project-card";
import { projects } from "@/content/projects";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("projects.page");
  return { title: t("title"), description: t("description") };
}

export default async function ProjectsPage() {
  const t = await getTranslations("projects.page");

  return (
    <PageLayout title={t("title")} description={t("description")}>
      <ProjectGrid projects={projects} />
    </PageLayout>
  );
}
