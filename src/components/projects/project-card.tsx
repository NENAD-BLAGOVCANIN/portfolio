import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";

import { GithubIcon } from "@/components/icons/github";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Typography } from "@/components/ui/typography";
import { localize } from "@/content/localized";
import { cn } from "@/lib/utils";
import type { Project } from "@/content/projects";

/**
 * A screenshot first - for UI work the picture is the evidence - then what it
 * is, what it's built with, and where to see it. A project with a case study
 * leads with that: the picture and the first link go to it.
 */
export function ProjectCard({ project }: { project: Project }) {
  const t = useTranslations("projects");
  const locale = useLocale();

  const caseStudyHref = project.caseStudy ? `/projects/${project.caseStudy}` : null;
  const image = (
    <Image
      src={project.image}
      alt=""
      sizes="(min-width: 1024px) 600px, 100vw"
      className="aspect-[1200/710] h-auto w-full object-cover object-top transition-transform duration-300 hover:scale-[1.02]"
    />
  );

  return (
    <Card className="gap-0 overflow-hidden py-0">
      {caseStudyHref ? (
        <Link href={caseStudyHref} tabIndex={-1} aria-hidden className="block border-b bg-muted">
          {image}
        </Link>
      ) : (
        <a
          href={project.liveUrl ?? project.codeUrl}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={-1}
          aria-hidden
          className="block border-b bg-muted"
        >
          {image}
        </a>
      )}

      <div className="flex flex-1 flex-col gap-3 p-6">
        <Typography as="h3" variant="h5">
          {project.title}
        </Typography>
        <Typography variant="body2" color="secondary">
          {localize(project.summary, locale)}
        </Typography>

        <ul className="flex flex-wrap gap-1.5">
          {project.stack.map((tech) => (
            <li key={tech}>
              <Badge variant="outline" className="font-normal">
                {tech}
              </Badge>
            </li>
          ))}
        </ul>

        <div className="mt-auto flex flex-wrap gap-4 pt-2">
          {caseStudyHref && (
            <Link
              href={caseStudyHref}
              className="group inline-flex items-center gap-1 text-sm font-medium text-brand underline-offset-4 hover:underline"
            >
              {t("caseStudy")}
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                "inline-flex items-center gap-1 text-sm font-medium underline-offset-4 hover:underline",
                caseStudyHref ? "text-muted-foreground hover:text-foreground" : "text-brand",
              )}
            >
              {t("live")}
              <ArrowUpRight className="size-4" />
            </a>
          )}
          {project.codeUrl && (
            <a
              href={project.codeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
            >
              <GithubIcon className="size-4" />
              {t("code")}
            </a>
          )}
        </div>
      </div>
    </Card>
  );
}

export function ProjectGrid({ projects }: { projects: Project[] }) {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {projects.map((project) => (
        <ProjectCard key={project.slug} project={project} />
      ))}
    </div>
  );
}
