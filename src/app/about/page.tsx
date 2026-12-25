import type { Metadata } from "next";
import { Hammer, Mail, NotebookPen, Sparkles, Users, type LucideIcon } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";

import { LinkedinIcon } from "@/components/icons/linkedin";
import { PageSection } from "@/components/layout/page-section";
import { PageLayout } from "@/components/layout/page-layout";
import { StackList } from "@/components/stack/stack-list";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Typography } from "@/components/ui/typography";
import { siteConfig } from "@/config/site";
import {
  facts,
  interests,
  principles,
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
 * screens for, then how I work, the tools and the rest. Each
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
        <PageSection title={t("sections.story")}>
          <div className="max-w-2xl space-y-4">
            {story.map((paragraph, i) => (
              <Typography key={i} variant="body1" color="secondary" className="text-pretty">
                {localize(paragraph, locale)}
              </Typography>
            ))}
          </div>
        </PageSection>

        <PageSection title={t("sections.facts")}>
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
        </PageSection>

        <PageSection title={t("sections.principles")}>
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
        </PageSection>

        <PageSection id="stack" title={t("sections.skills")}>
          <StackList />
        </PageSection>

        <PageSection title={t("sections.interests")}>
          <ul className="flex flex-wrap gap-1.5">
            {interests.map((interest) => (
              <li key={interest.en}>
                <Badge variant="secondary" className="font-normal">
                  {localize(interest, locale)}
                </Badge>
              </li>
            ))}
          </ul>
        </PageSection>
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
