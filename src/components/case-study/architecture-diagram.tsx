import { ArrowDown } from "lucide-react";
import { useTranslations } from "next-intl";

import { cn } from "@/lib/utils";

function Node({ title, detail, className }: { title: string; detail?: string; className?: string }) {
  return (
    <div className={cn("rounded-lg border bg-background px-3 py-2.5", className)}>
      <div className="text-sm font-medium">{title}</div>
      {detail && <div className="mt-0.5 text-xs leading-5 text-muted-foreground">{detail}</div>}
    </div>
  );
}

function Arrow() {
  return (
    <div className="flex justify-center py-2 text-muted-foreground" aria-hidden>
      <ArrowDown className="size-4" />
    </div>
  );
}

/**
 * TaskCivic's deployment, drawn in boxes: the three clients, the shared edge,
 * and one city's isolated instance, repeated per city.
 */
export function ArchitectureDiagram() {
  const t = useTranslations("projects.caseStudyDiagram");

  return (
    <figure className="rounded-2xl border bg-muted/40 p-4 sm:p-6">
      <div className="grid gap-2 sm:grid-cols-3">
        <Node title="Citizen site" detail={t("citizen")} />
        <Node title="Office app" detail={t("office")} />
        <Node title="Mobile app" detail={t("mobile")} />
      </div>
      <Arrow />
      <Node title="nginx edge" detail={t("edge")} className="text-center" />
      <Arrow />
      <div className="relative">
        {/* Two offset panes behind the instance read as "one of many". */}
        <div aria-hidden className="absolute inset-0 translate-x-2 translate-y-2 rounded-xl border bg-background/40" />
        <div aria-hidden className="absolute inset-0 translate-x-1 translate-y-1 rounded-xl border bg-background/70" />
        <div className="relative rounded-xl border bg-card p-3 sm:p-4">
          <div className="mb-3 flex items-baseline justify-between gap-3">
            <span className="text-sm font-medium">{t("instance")}</span>
            <span className="text-xs text-muted-foreground">{t("perCity")}</span>
          </div>
          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
            <Node title="API" detail="Express · Prisma" />
            <Node title="PostgreSQL" detail={t("postgres")} />
            <Node title="Zitadel" detail={t("zitadel")} />
            <Node title="MinIO" detail={t("minio")} />
          </div>
        </div>
      </div>
      <figcaption className="mt-6 text-xs leading-5 text-muted-foreground">{t("caption")}</figcaption>
    </figure>
  );
}
