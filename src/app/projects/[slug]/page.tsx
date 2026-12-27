import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";

import { PageSection as Section } from "@/components/layout/page-section";
import { ArchitectureDiagram, BlokPilotDiagram } from "@/components/case-study/architecture-diagram";
import { PageLayout } from "@/components/layout/page-layout";
import { ThemedImage } from "@/components/projects/themed-image";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Stat } from "@/components/ui/stat";
import { Typography } from "@/components/ui/typography";
import { caseStudies, getCaseStudy } from "@/content/case-studies";
import { localize } from "@/content/localized";
import { cn } from "@/lib/utils";

export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) return {};
  const locale = await getLocale();
  return { title: study.title, description: localize(study.summary, locale) };
}

/**
 * A project in depth, in the order an engineer reviewing it would ask:
 * what is it and what was my part, how big, why it exists, what the pieces
 * are, how they fit, and the decisions behind them - each with its cost.
 */
export default async function CaseStudyPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();

  const t = await getTranslations("projects.caseStudyPage");
  const locale = await getLocale();
  const next = caseStudies[(caseStudies.indexOf(study) + 1) % caseStudies.length];

  return (
    <PageLayout
      eyebrow={t("eyebrow")}
      title={
        <span className="flex flex-wrap items-center gap-x-3 gap-y-2">
          {study.title}
          {study.status && (
            <Badge variant="outline" className="font-normal">
              {localize(study.status, locale)}
            </Badge>
          )}
        </span>
      }
      description={localize(study.summary, locale)}
    >
      <div className="-mt-4 mb-10 flex flex-wrap gap-2 lg:-mt-6">
        {study.links.map((link, i) => (
          <Button key={link.href} variant={i === 0 ? "primary" : "secondary"} asChild>
            <a href={link.href} target="_blank" rel="noopener noreferrer">
              {localize(link.label, locale)}
              <ArrowUpRight />
            </a>
          </Button>
        ))}
      </div>

      <dl className="mb-10 grid gap-x-8 gap-y-4 border-y py-6 sm:grid-cols-3">
        {study.meta.map((item) => (
          <div key={item.label.en}>
            <dt className="text-sm text-muted-foreground">{localize(item.label, locale)}</dt>
            <dd className="mt-1 text-sm font-medium">{localize(item.value, locale)}</dd>
          </div>
        ))}
      </dl>

      <div className="overflow-hidden rounded-2xl border bg-muted">
        <ThemedImage
          image={study.hero}
          alt=""
          fetchPriority="high"
          sizes="(min-width: 1024px) 976px, 100vw"
          className="aspect-[1200/710] h-auto w-full object-cover object-top"
        />
      </div>

      <div className="mt-12 divide-y border-y">
        <Section title={t("numbers")}>
          <div className="grid gap-x-8 gap-y-4 sm:grid-cols-3 sm:gap-y-8">
            {study.stats.map((stat) => (
              <Stat key={stat.label.en} value={stat.value} label={localize(stat.label, locale)} />
            ))}
          </div>
        </Section>

        <Section title={localize(study.intro.title, locale)}>
          <div className="max-w-2xl space-y-4">
            {study.intro.paragraphs.map((paragraph, i) => (
              <Typography key={i} variant="body1" color="secondary" className="text-pretty">
                {localize(paragraph, locale)}
              </Typography>
            ))}
          </div>
        </Section>

        <Section title={t("built")}>
          <div className="grid gap-3 sm:grid-cols-2">
            {study.surfaces.map((surface) => (
              <Card key={surface.name} className="gap-3 py-5 shadow-none">
                <CardHeader className="gap-1 px-5">
                  <CardTitle>{surface.name}</CardTitle>
                  <CardDescription className="text-xs">{localize(surface.who, locale)}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3 px-5">
                  <Typography variant="body2" color="secondary">
                    {localize(surface.body, locale)}
                  </Typography>
                  <Typography variant="caption" className="font-mono">
                    {surface.stack}
                  </Typography>
                </CardContent>
              </Card>
            ))}
          </div>
        </Section>

        {study.galleries?.map((gallery) => (
          <Section key={gallery.title.en} title={localize(gallery.title, locale)}>
            {gallery.intro && (
              <Typography variant="body1" color="secondary" className="-mt-2 mb-6 max-w-2xl text-pretty">
                {localize(gallery.intro, locale)}
              </Typography>
            )}
            <div className="grid gap-x-4 gap-y-6 sm:grid-cols-2">
              {gallery.images.map((item) => (
                <figure key={item.alt.en} className={cn(item.wide && "sm:col-span-2")}>
                  <div className="overflow-hidden rounded-2xl border bg-muted">
                    <ThemedImage
                      image={item.image}
                      alt={localize(item.alt, locale)}
                      sizes={item.wide ? "(min-width: 1024px) 976px, 100vw" : "(min-width: 1024px) 480px, (min-width: 640px) 50vw, 100vw"}
                      className="h-auto w-full"
                    />
                  </div>
                  <figcaption className="mt-2.5 text-sm text-muted-foreground">
                    {localize(item.caption, locale)}
                  </figcaption>
                </figure>
              ))}
            </div>
          </Section>
        ))}

        {study.diagram && (
          <Section title={t("architecture")}>
            {study.diagram === "blokpilot" ? <BlokPilotDiagram /> : <ArchitectureDiagram />}
          </Section>
        )}

        {study.screens && (
          <Section title={t("screens")}>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {study.screens.map((screen) => (
                <div key={screen.alt.en} className="overflow-hidden rounded-2xl border bg-muted">
                  <ThemedImage
                    image={screen.image}
                    alt={localize(screen.alt, locale)}
                    sizes="(min-width: 640px) 240px, 50vw"
                    className="h-auto w-full"
                  />
                </div>
              ))}
            </div>
          </Section>
        )}

        <Section title={t("decisions")}>
          <ol className="divide-y">
            {study.decisions.map((decision, i) => (
              <li key={decision.title.en} className="grid gap-2 py-6 first:pt-0 last:pb-0 sm:grid-cols-[2.5rem_1fr]">
                <span className="font-mono text-sm text-muted-foreground tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="max-w-2xl">
                  <Typography variant="h6" as="h3">
                    {localize(decision.title, locale)}
                  </Typography>
                  <Typography variant="body2" color="secondary" className="mt-2 text-pretty">
                    {localize(decision.body, locale)}
                  </Typography>
                  {decision.tradeoff && (
                    <Typography variant="body2" color="secondary" className="mt-3 border-l-2 pl-3 text-pretty">
                      <span className="font-medium text-foreground">{t("tradeoff")}: </span>
                      {localize(decision.tradeoff, locale)}
                    </Typography>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </Section>

        <Section title={t("stack")}>
          <dl className="space-y-4">
            {study.stack.map((group) => (
              <div key={group.label.en} className="grid gap-2 sm:grid-cols-[7.5rem_1fr] sm:gap-4">
                <dt className="pt-0.5 text-sm text-muted-foreground">{localize(group.label, locale)}</dt>
                <dd className="flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <Badge key={item} variant="outline" className="font-normal">
                      {item}
                    </Badge>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </Section>
      </div>

      <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
        <Button variant="ghost" asChild className="-ml-3">
          <Link href="/projects">
            <ArrowLeft />
            {t("back")}
          </Link>
        </Button>
        {next !== study && (
          <Button variant="secondary" asChild>
            <Link href={`/projects/${next.slug}`} className="group">
              {t("next")}: {next.title}
              <ArrowRight className="transition-transform group-hover:translate-x-0.5" />
            </Link>
          </Button>
        )}
      </div>
    </PageLayout>
  );
}
