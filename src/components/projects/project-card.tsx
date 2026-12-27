import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";

import { GithubIcon } from "@/components/icons/github";
import { ThemedImage } from "@/components/projects/themed-image";
import { Badge } from "@/components/ui/badge";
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
  // A fixed 2:1 frame the screenshot fills, anchored at the top: the header
  // and hero stay in view and the empty strip at the foot of the page is
  // cropped away. It zooms in a touch when the card is hovered.
  const image = (
    <ThemedImage
      image={project.image}
      alt=""
      fill
      sizes="(min-width: 1024px) 480px, (min-width: 768px) 50vw, 100vw"
      className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none"
    />
  );
  const frame = "relative block aspect-[2/1] overflow-hidden border-b bg-muted";

  return (
    // The same tile as the tech stack: hairline border, lifts on hover.
    <div className="group flex flex-col overflow-hidden rounded-xl border bg-card transition-all duration-300 hover:-translate-y-0.5 hover:border-foreground/20 hover:shadow-md motion-reduce:hover:translate-y-0">
      {caseStudyHref ? (
        <Link href={caseStudyHref} tabIndex={-1} aria-hidden className={frame}>
          {image}
        </Link>
      ) : (
        <a
          href={project.liveUrl ?? project.codeUrl}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={-1}
          aria-hidden
          className={frame}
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
              className="group/link inline-flex items-center gap-1 text-sm font-medium text-brand underline-offset-4 hover:underline"
            >
              {t("caseStudy")}
              <ArrowRight className="size-4 transition-transform group-hover/link:translate-x-0.5" />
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
    </div>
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
