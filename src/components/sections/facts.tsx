import { Building2, CalendarDays, Globe2, Layers } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";

import { CompanyMark, formatDate } from "@/components/experience/experience-list";
import { CountUp } from "@/components/facts/count-up";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/config/site";
import { experience } from "@/content/experience";
import { localize } from "@/content/localized";
import { stackCount } from "@/content/stack";
import { getYearsOfExperience } from "@/lib/experience";

/**
 * Four headline figures as one panel split into columns: an icon, the figure
 * counting up the first time it scrolls into view, its label and a line that
 * backs it up. No heading: the figures are the point. They are counted from
 * the content, so they stay true as it grows.
 */
export async function Facts() {
  const t = await getTranslations("home.facts");
  const locale = await getLocale();
  const years = await getYearsOfExperience();

  const companies = [...new Map(experience.map((entry) => [entry.company, entry])).values()];
  // Countries of the companies worked for, not where the work was done; once each, oldest first.
  const countries = [...new Set(experience.toReversed().map((entry) => localize(entry.companyCountry, locale)))];

  const facts = [
    {
      icon: CalendarDays,
      value: years,
      suffix: "+",
      label: t("years"),
      note: t("yearsNote", { since: formatDate(siteConfig.careerStart, locale) }),
    },
    { icon: Globe2, value: countries.length, label: t("countries"), note: countries.join(" · ") },
    {
      icon: Building2,
      value: companies.length,
      label: t("companies"),
      note: (
        <span className="flex justify-center gap-1">
          {companies.map((entry) => (
            <span key={entry.company} title={entry.company} className="[&>*]:size-5 [&>*]:rounded-md">
              <CompanyMark entry={entry} compact />
            </span>
          ))}
        </span>
      ),
    },
    { icon: Layers, value: stackCount.tools, label: t("tools"), note: t("toolsNote", { areas: stackCount.areas }) },
  ];

  return (
    <section id="facts" aria-label={t("title")} className="scroll-mt-24 border-t [.home-band+&]:border-t-0">
      <Container>
        <div className="py-12 lg:py-16">
          {/* One panel; the 1px gaps over a border-coloured fill draw the dividers, in both directions on a phone. */}
          <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border bg-border lg:grid-cols-4">
            {facts.map((fact) => (
              <div
                key={fact.label}
                className="group relative flex flex-col items-center bg-card px-4 py-10 text-center lg:py-12"
              >
                <span className="relative flex size-9 items-center justify-center rounded-lg border bg-background text-muted-foreground transition-colors group-hover:text-foreground">
                  <fact.icon className="size-4" />
                </span>
                <dt className="sr-only">{fact.label}</dt>
                <dd className="relative mt-5">
                  <span className="block text-5xl font-semibold tracking-display leading-none lg:text-6xl">
                    <CountUp value={fact.value} suffix={fact.suffix} />
                  </span>
                  <span className="mt-3 block text-sm font-medium">{fact.label}</span>
                  <span className="mt-2 block text-xs text-muted-foreground">{fact.note}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </Container>
    </section>
  );
}
