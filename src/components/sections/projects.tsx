import { Code, FolderGit2, Layers } from "lucide-react";
import { useTranslations } from "next-intl";

import { FeatureCard } from "@/components/ui/feature-card";
import { Section, SectionHeader } from "@/components/ui/section";

// Placeholder data: replace with real projects.
const projects = [
  { title: "Project one", icon: FolderGit2, tone: "brand" },
  { title: "Project two", icon: Code, tone: "blue" },
  { title: "Project three", icon: Layers, tone: "purple" },
] as const;

export function Projects() {
  const t = useTranslations("home.projects");

  return (
    <Section id="work" background="muted">
      <SectionHeader title={t("title")} description={t("description")} />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <FeatureCard
            key={project.title}
            icon={project.icon}
            tone={project.tone}
            title={project.title}
            description={t("placeholder")}
          />
        ))}
      </div>
    </Section>
  );
}
