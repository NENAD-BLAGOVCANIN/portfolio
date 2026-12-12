import { getLocale, getTranslations } from "next-intl/server";

import { CompanyMark, formatDate } from "@/components/experience/experience-list";
import { HomeSection } from "@/components/sections/home-section";
import { Typography } from "@/components/ui/typography";
import { experience } from "@/content/experience";
import { localize } from "@/content/localized";

/** The latest roles as cards that lift on hover. */
export async function ExperienceHighlights() {
  const t = await getTranslations("home.experience");
  const tx = await getTranslations("experience");
  const locale = await getLocale();
  const entries = experience.slice(0, 3);


  return (
    <HomeSection id="experience" band title={t("title")} seeAll={{ href: "/experience", label: t("seeAll") }}>
      <ul className="space-y-4">
        {entries.map((entry) => {
          const current = entry.end === null;
          const dates = `${formatDate(entry.start, locale)} – ${entry.end ? formatDate(entry.end, locale) : tx("present")}`;

          return (
            <li
              key={`${entry.company}-${entry.start}`}
              className="group rounded-xl border bg-card p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-foreground/20 hover:shadow-md motion-reduce:hover:translate-y-0 sm:p-6"
            >
              <div className="flex gap-4">
                <CompanyMark entry={entry} compact />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <Typography as="h3" variant="h6">
                      {localize(entry.role, locale)}
                    </Typography>
                    <Typography variant="caption" className="tabular-nums">
                      {dates}
                    </Typography>
                  </div>
                  <Typography variant="body2" color="secondary">
                    <span className="font-medium text-foreground">{entry.company}</span>
                    {` · ${tx(`type.${entry.type}`)} · ${localize(entry.location, locale).split(",")[0]}`}
                    {current ? (
                      <span className="ml-2 inline-flex items-center gap-1.5 rounded-full border px-2 py-px align-middle text-xs font-medium text-foreground">
                        <span className="size-1.5 rounded-full bg-foreground" />
                        {t("current")}
                      </span>
                    ) : null}
                  </Typography>
                  <Typography variant="body2" color="secondary" className="mt-3 max-w-2xl text-pretty">
                    {localize(entry.summary, locale)}
                  </Typography>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </HomeSection>
  );
}
