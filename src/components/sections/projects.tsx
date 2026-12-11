import { Code, FolderGit2, Layers } from "lucide-react";

import { FeatureCard } from "@/components/ui/feature-card";
import { Section, SectionHeader } from "@/components/ui/section";

// Placeholder data: replace with real projects.
const projects = [
  { title: "Project one", description: "Short description of the project.", icon: FolderGit2, tone: "brand" },
  { title: "Project two", description: "Short description of the project.", icon: Code, tone: "blue" },
  { title: "Project three", description: "Short description of the project.", icon: Layers, tone: "purple" },
] as const;

export function Projects() {
  return (
    <Section id="projects" background="muted">
      <SectionHeader title="Projects" description="A selection of things I've built." />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <FeatureCard
            key={project.title}
            icon={project.icon}
            tone={project.tone}
            title={project.title}
            description={project.description}
          />
        ))}
      </div>
    </Section>
  );
}
