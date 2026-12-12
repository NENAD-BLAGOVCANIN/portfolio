import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";

import { Badge } from "@/components/ui/badge";
import { Typography } from "@/components/ui/typography";
import type { ExperienceEntry } from "@/content/experience";
import { localize } from "@/content/localized";
import { cn } from "@/lib/utils";

/**
 * The company's logo on a white tile, as LinkedIn shows them: most logos are
 * drawn for a white ground, so the tile stays white in dark mode too. Shown
 * as supplied - not recoloured. A logo that is already a coloured tile
 * (`logoIsTile`) goes without the white tile. Without a logo, the initial.
 */
export function CompanyMark({
  entry,
  compact,
}: {
  entry: ExperienceEntry;
  compact: boolean;
}) {
  const size = compact ? "size-10" : "size-12";

  if (entry.logo) {
    return (
      <Image
        src={entry.logo}
        alt=""
        sizes={compact ? "40px" : "48px"}
        className={cn(
          size,
          "shrink-0 rounded-lg object-contain",
          !entry.logoIsTile && "border bg-white",
        )}
      />
    );
  }

  return (
    <span
      aria-hidden
      className={cn(
        size,
        "flex shrink-0 items-center justify-center rounded-lg border bg-muted text-base font-semibold text-muted-foreground",
      )}
    >
      {entry.company.charAt(0).toUpperCase()}
    </span>
  );
}

export function formatDate(value: string, locale: string): string {
  const [year, month] = value.split("-").map(Number);
  if (!month) return String(year);
  return new Intl.DateTimeFormat(locale, {
    month: "short",
    year: "numeric",
  }).format(new Date(Date.UTC(year, month - 1, 1)));
}

/**
 * Roles as a timeline, the way LinkedIn lists them: logo, title with the
 * dates at the end of its line, company, and what the work was.
 */
export function ExperienceList({
  entries,
  compact = false,
  className,
}: {
  entries: ExperienceEntry[];
  /** The home page's version: one-line summary, no stack row. */
  compact?: boolean;
  className?: string;
}) {
  const t = useTranslations("experience");
  const locale = useLocale();

  return (
    <ol className={cn("divide-y border-y", className)}>
      {entries.map((entry) => {
        const dates = `${formatDate(entry.start, locale)} – ${
          entry.end ? formatDate(entry.end, locale) : t("present")
        }`;

        return (
          <li
            key={`${entry.company}-${entry.start}`}
            className={compact ? "py-6" : "py-6 lg:py-8"}
          >
            <div className="flex gap-4">
              <CompanyMark entry={entry} compact={compact} />

              {/* Three tiers only: the role (with its dates), one quiet line
                  of facts about it, then the text. */}
              <div className="min-w-0 flex-1">
                {/* Dates at the end of the title line; on a narrow
                    screen they wrap beneath the title instead. */}
                <div className="flex flex-wrap items-baseline justify-between gap-x-6">
                  <Typography as="h3" variant="h6">
                    {localize(entry.role, locale)}
                  </Typography>
                  <Typography
                    variant="body2"
                    color="secondary"
                    className="whitespace-nowrap tabular-nums"
                  >
                    {dates}
                  </Typography>
                </div>
                <Typography variant="body2" color="secondary">
                  {entry.companyUrl ? (
                    <a
                      href={entry.companyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-foreground underline-offset-4 hover:underline"
                    >
                      {entry.company}
                    </a>
                  ) : (
                    <span className="font-medium text-foreground">
                      {entry.company}
                    </span>
                  )}
                  {[
                    t(`type.${entry.type}`),
                    // The home preview keeps just the city; the full page
                    // gives the whole place.
                    compact
                      ? localize(entry.location, locale).split(",")[0]
                      : localize(entry.location, locale),
                    t(`workMode.${entry.workMode}`),
                  ].map((part) => ` · ${part}`)}
                </Typography>

                {compact ? (
                  <Typography
                    variant="body2"
                    color="secondary"
                    className="mt-2 max-w-2xl"
                  >
                    {localize(entry.summary, locale)}
                  </Typography>
                ) : (
                  <div className="mt-3 max-w-3xl space-y-3">
                    {(
                      entry.description[
                        locale as keyof typeof entry.description
                      ] ?? entry.description.en
                    ).map((paragraph) => (
                      <Typography
                        key={paragraph.slice(0, 32)}
                        variant="body2"
                        color="secondary"
                      >
                        {paragraph}
                      </Typography>
                    ))}
                  </div>
                )}

                {!compact && entry.stack.length > 0 && (
                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {entry.stack.map((tech) => (
                      <li key={tech}>
                        <Badge variant="outline" className="font-normal">
                          {tech}
                        </Badge>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
