import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import { DownloadCvButton } from "@/components/cv/download-cv-button";
import { ExperienceList } from "@/components/experience/experience-list";
import { PageLayout } from "@/components/layout/page-layout";
import { experience } from "@/content/experience";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("experience.page");
  return { title: t("title"), description: t("description") };
}

export default async function ExperiencePage() {
  const t = await getTranslations("experience.page");

  return (
    <PageLayout title={t("title")} description={t("description")} actions={<DownloadCvButton />}>
      <ExperienceList entries={experience} className="border-y-0" />
    </PageLayout>
  );
}
