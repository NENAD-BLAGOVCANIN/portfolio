import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { getTranslations } from "next-intl/server";

import { GithubIcon } from "@/components/icons/github";
import { PageLayout } from "@/components/layout/page-layout";
import { PageSection } from "@/components/layout/page-section";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Typography } from "@/components/ui/typography";
import { siteConfig } from "@/config/site";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("colophon.page");
  return { title: t("title"), description: t("description") };
}

/** The order the details are shown in; their text is under `colophon.details`. */
const details = ["languages", "content", "themes", "scale", "signature", "server"] as const;

const stack = [
  "Next.js 16",
  "React 19",
  "TypeScript",
  "Tailwind CSS 4",
  "shadcn/ui",
  "Radix UI",
  "next-intl",
  "lucide",
  "Geist",
  "Great Vibes",
  "Netlify",
];

/** What the site is built with, and the few decisions worth explaining. */
export default async function ColophonPage() {
  const t = await getTranslations("colophon");

  return (
    <PageLayout title={t("page.title")} description={t("page.description")}>
      <div className="divide-y border-y">
        <PageSection title={t("sections.stack")}>
          <ul className="flex flex-wrap gap-1.5">
            {stack.map((item) => (
              <li key={item}>
                <Badge variant="outline" className="font-normal">
                  {item}
                </Badge>
              </li>
            ))}
          </ul>
        </PageSection>

        <PageSection title={t("sections.details")}>
          <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {details.map((key) => (
              <div key={key}>
                <Typography as="dt" variant="h6">
                  {t(`details.${key}.title`)}
                </Typography>
                <Typography as="dd" variant="body2" color="secondary" className="mt-2 text-pretty">
                  {t(`details.${key}.body`)}
                </Typography>
              </div>
            ))}
          </dl>
        </PageSection>

        <PageSection title={t("sections.source")}>
          <Button variant="secondary" asChild>
            <a href={siteConfig.sourceUrl} target="_blank" rel="noopener noreferrer">
              <GithubIcon />
              {t("source")}
              <ArrowUpRight />
            </a>
          </Button>
        </PageSection>
      </div>
    </PageLayout>
  );
}
