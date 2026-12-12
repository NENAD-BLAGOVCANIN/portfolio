import type { Metadata } from "next";
import { Hammer, Mail, NotebookPen, Sparkles, Users, type LucideIcon } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";

import { LinkedinIcon } from "@/components/icons/linkedin";
import { AboutSection } from "@/components/about/about-section";
import { PageLayout } from "@/components/layout/page-layout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Typography } from "@/components/ui/typography";
import { siteConfig } from "@/config/site";
import {
  education,
  facts,
  interests,
  principles,
  skillGroups,
  story,
  type PrincipleIcon,
} from "@/content/about";
import { localize } from "@/content/localized";
import { getYearsOfExperience } from "@/lib/experience";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("about.page");
  return { title: t("title"), description: t("description") };
}

const principleIcons: Record<PrincipleIcon, LucideIcon> = {
  ship: Sparkles,
  user: Users,
  craft: Hammer,
  team: NotebookPen,
};

/**
 * One narrow column read top to bottom: who, then the facts a recruiter
 * screens for, then how I work, the tools, education and the rest. Each
 * section is a label on the left and its content on the right, divided by
 * hairlines, so the page scans like a settings screen rather than a brochure.
 */
export default async function AboutPage() {
  const t = await getTranslations("about");
  const locale = await getLocale();
  const years = await getYearsOfExperience();

  return (
    <PageLayout title={t("page.title")} description={t("page.description")}>
      <div className="divide-y border-y">
        <AboutSection title={t("sections.story")}>
          <div className="max-w-2xl space-y-4">
            {story.map((paragraph, i) => (
              <Typography key={i} variant="body1" color="secondary" className="text-pretty">
                {localize(paragraph, locale)}
              </Typography>
            ))}
          </div>
        </AboutSection>

        <AboutSection title={t("sections.facts")}>
          <Card className="gap-0 py-0">
            <dl className="divide-y">
              {facts.map((fact) => (
                <div key={fact.key} className="grid grid-cols-[7.5rem_1fr] gap-4 px-5 py-3 text-sm">
                  <dt className="text-muted-foreground">{t(`facts.${fact.key}`)}</dt>
                  <dd className="font-medium">
                    {fact.value ? localize(fact.value, locale) : t("facts.experienceValue", { years })}
                  </dd>
                </div>
              ))}
            </dl>
          </Card>
        </AboutSection>

        <AboutSection title={t("sections.principles")}>
          <div className="grid gap-3 sm:grid-cols-2">
            {principles.map((principle) => {
              const Icon = principleIcons[principle.icon];
              return (
                <Card key={principle.icon} className="gap-3 py-5 shadow-none">
                  <CardHeader className="gap-3 px-5">
                    <span className="flex size-8 items-center justify-center rounded-md border bg-muted text-muted-foreground">
                      <Icon className="size-4" />
                    </span>
                    <CardTitle className="text-sm">{localize(principle.title, locale)}</CardTitle>
                  </CardHeader>
                  <CardContent className="px-5">
                    <CardDescription>{localize(principle.body, locale)}</CardDescription>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </AboutSection>

        <AboutSection title={t("sections.skills")}>
          <dl className="space-y-4">
            {skillGroups.map((group) => (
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
        </AboutSection>

        <AboutSection title={t("sections.education")}>
          <ul className="space-y-4">
            {education.map((entry) => (
              <li key={entry.period} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <div>
                  <Typography variant="subtitle2">{localize(entry.title, locale)}</Typography>
                  <Typography variant="body2" color="secondary">
                    {localize(entry.school, locale)}
                  </Typography>
                </div>
                <Typography variant="body2" color="secondary" className="tabular-nums">
                  {entry.period}
                </Typography>
              </li>
            ))}
          </ul>
        </AboutSection>

        <AboutSection title={t("sections.interests")}>
          <ul className="flex flex-wrap gap-1.5">
            {interests.map((interest) => (
              <li key={interest.en}>
                <Badge variant="secondary" className="font-normal">
                  {localize(interest, locale)}
                </Badge>
              </li>
            ))}
          </ul>
        </AboutSection>
      </div>

      <Card className="mt-12 shadow-none">
        <CardHeader>
          <CardTitle>{t("cta.title")}</CardTitle>
          <CardDescription>{t("cta.body")}</CardDescription>
        </CardHeader>
        <CardFooter className="flex-wrap gap-2">
          <Button variant="primary" asChild>
            <a href={`mailto:${siteConfig.email}`}>
              <Mail />
              {t("cta.email")}
            </a>
          </Button>
          {siteConfig.linkedinUrl && (
            <Button variant="secondary" asChild>
              <a href={siteConfig.linkedinUrl} target="_blank" rel="noopener noreferrer">
                <LinkedinIcon />
                {t("cta.linkedin")}
              </a>
            </Button>
          )}
        </CardFooter>
      </Card>
    </PageLayout>
  );
}
