import Link from "next/link";
import { useTranslations } from "next-intl";

import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

/**
 * The site's mark: initials on a brand tile, then the name and role. The tile
 * alone is what a favicon would be; the name drops off on the smallest screens
 * only if space runs out.
 */
export function Monogram({ className }: { className?: string }) {
  const t = useTranslations("layout");

  return (
    <Link
      href="/"
      aria-label={`${siteConfig.name}, ${t("header.home")}`}
      className={cn("group flex w-fit items-center gap-3", className)}
    >
      <span className="flex size-9 items-center justify-center rounded-lg bg-brand text-sm font-semibold tracking-display text-brand-foreground transition-transform group-hover:-rotate-3">
        {siteConfig.initials}
      </span>
      <span className="flex flex-col">
        <span className="text-sm leading-5 font-semibold">{siteConfig.name}</span>
        <span className="text-xs leading-4 text-muted-foreground">{t("role")}</span>
      </span>
    </Link>
  );
}
