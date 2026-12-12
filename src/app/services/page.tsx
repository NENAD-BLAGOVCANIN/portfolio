import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, Globe, LayoutDashboard, Smartphone, Wrench, type LucideIcon } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";

import { PageLayout } from "@/components/layout/page-layout";
import { PageSection } from "@/components/layout/page-section";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Typography } from "@/components/ui/typography";
import { localize } from "@/content/localized";
import { guarantees, process, services, type Service } from "@/content/services";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("services.page");
  return { title: t("title"), description: t("description") };
}

const icons: Record<Service["icon"], LucideIcon> = {
  globe: Globe,
  layout: LayoutDashboard,
  smartphone: Smartphone,
  wrench: Wrench,
};

/**
 * Written for a business owner rather than an engineer: what they get, what
 * it costs to start, how working together goes, and one way to begin.
 */
export default async function ServicesPage() {
  const t = await getTranslations("services");
  const locale = await getLocale();
  const price = new Intl.NumberFormat(locale, { style: "currency", currency: "EUR", maximumFractionDigits: 0 });

  return (
    <PageLayout title={t("page.title")} description={t("page.description")}>
      <div className="divide-y border-y">
        <PageSection title={t("sections.packages")}>
          <div className="grid gap-4 md:grid-cols-2">
            {services.map((service) => {
              const Icon = icons[service.icon];
              return (
                <Card key={service.id} className="gap-5 shadow-none">
                  <CardHeader className="gap-3">
                    <span className="flex size-9 items-center justify-center rounded-md border bg-muted text-muted-foreground">
                      <Icon className="size-4" />
                    </span>
                    <CardTitle className="text-lg">{localize(service.title, locale)}</CardTitle>
                    <CardDescription className="text-pretty">{localize(service.outcome, locale)}</CardDescription>
                  </CardHeader>

                  <CardContent className="flex-1">
                    <ul className="space-y-2">
                      {service.includes.map((item) => (
                        <li key={item.en} className="flex items-start gap-2 text-sm">
                          <Check className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
                          {localize(item, locale)}
                        </li>
                      ))}
                    </ul>
                  </CardContent>

                  <Separator />

                  <CardFooter className="flex-wrap items-end justify-between gap-4">
                    <div>
                      <Typography variant="caption">{t("from")}</Typography>
                      <div className="flex items-baseline gap-1">
                        <Typography variant="display" as="span">
                          {price.format(service.fromPrice)}
                        </Typography>
                        {service.perMonth && (
                          <Typography variant="body2" color="secondary" as="span">
                            {t("perMonth")}
                          </Typography>
                        )}
                      </div>
                      <Typography variant="caption">
                        {t("timeline")}: {localize(service.timeline, locale)}
                      </Typography>
                    </div>
                    <Button variant="secondary" asChild>
                      <Link href={`/contact?service=${service.id}`} className="group">
                        {t("start")}
                        <ArrowRight className="transition-transform group-hover:translate-x-0.5" />
                      </Link>
                    </Button>
                  </CardFooter>
                </Card>
              );
            })}
          </div>
          <Typography variant="body2" color="secondary" className="mt-4">
            {t("pricesNote")}
          </Typography>
        </PageSection>

        <PageSection title={t("sections.guarantees")}>
          <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
            {guarantees.map((item) => (
              <li key={item.en} className="flex items-start gap-2.5 text-sm">
                <span className="mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                  <Check className="size-3" strokeWidth={3} />
                </span>
                {localize(item, locale)}
              </li>
            ))}
          </ul>
        </PageSection>

        <PageSection title={t("sections.process")}>
          <ol className="relative space-y-8">
            {/* The thread the steps hang on. */}
            <span aria-hidden className="absolute top-2 bottom-2 left-[15px] w-px bg-border" />
            {process.map((step, i) => (
              <li key={step.title.en} className="relative grid grid-cols-[2rem_1fr] gap-4">
                <span className="z-10 flex size-8 items-center justify-center rounded-full border bg-background font-mono text-xs tabular-nums">
                  {i + 1}
                </span>
                <div className="max-w-2xl pt-1">
                  <Typography variant="h6" as="h3">
                    {localize(step.title, locale)}
                  </Typography>
                  <Typography variant="body2" color="secondary" className="mt-1 text-pretty">
                    {localize(step.body, locale)}
                  </Typography>
                </div>
              </li>
            ))}
          </ol>
        </PageSection>
      </div>

      <Card className="mt-12 shadow-none">
        <CardHeader>
          <CardTitle className="text-lg">{t("sections.cta")}</CardTitle>
          <CardDescription className="max-w-2xl">{t("cta.body")}</CardDescription>
        </CardHeader>
        <CardFooter>
          <Button variant="primary" asChild>
            <Link href="/contact" className="group">
              {t("cta.button")}
              <ArrowRight className="transition-transform group-hover:translate-x-0.5" />
            </Link>
          </Button>
        </CardFooter>
      </Card>
    </PageLayout>
  );
}
