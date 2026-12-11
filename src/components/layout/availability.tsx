import { useTranslations } from "next-intl";

import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

/** A quiet status pill: a pulsing brand dot and one line of text. */
export function Availability({ className }: { className?: string }) {
  const t = useTranslations("layout.header");

  if (!siteConfig.availability.available) return null;

  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border bg-card px-3 py-1 text-xs font-medium text-muted-foreground",
        className,
      )}
    >
      <span className="relative flex size-2">
        <span className="absolute inline-flex size-full animate-ping rounded-full bg-brand opacity-60 motion-reduce:animate-none" />
        <span className="relative inline-flex size-2 rounded-full bg-brand" />
      </span>
      {t("available")}
    </span>
  );
}
