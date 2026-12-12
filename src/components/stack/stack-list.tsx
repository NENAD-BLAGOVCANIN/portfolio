import { useLocale, useTranslations } from "next-intl";

import { Badge } from "@/components/ui/badge";
import { localize } from "@/content/localized";
import { stack, type StackLevel } from "@/content/stack";
import { cn } from "@/lib/utils";

const levelClass: Record<StackLevel, string> = {
  daily: "border-transparent bg-secondary text-secondary-foreground",
  shipped: "border-border bg-transparent text-muted-foreground",
};

/** One tool. Filled for what I use daily, outlined and quieter for the rest. */
export function StackBadge({ name, level }: { name: string; level: StackLevel }) {
  return (
    <Badge variant="outline" className={cn("h-7 px-2.5 text-[13px] font-normal", levelClass[level])}>
      {name}
    </Badge>
  );
}

/**
 * The whole stack, by group, with a legend for the two levels. A long list
 * stays scannable because each row is one area and the levels read at a glance.
 */
export function StackList() {
  const t = useTranslations("about.stack");
  const locale = useLocale();

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted-foreground">
        <span className="flex items-center gap-2">
          <StackBadge name={t("daily")} level="daily" />
        </span>
        <span className="flex items-center gap-2">
          <StackBadge name={t("shipped")} level="shipped" />
        </span>
      </div>

      <dl className="divide-y border-t">
        {stack.map((group) => (
          <div key={group.id} className="grid gap-2 py-4 sm:grid-cols-[10rem_1fr] sm:gap-6">
            <dt className="pt-1 text-sm font-medium">{localize(group.label, locale)}</dt>
            <dd className="flex flex-wrap gap-1.5">
              {group.items.map((item) => (
                <StackBadge key={item.name} name={item.name} level={item.level} />
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
