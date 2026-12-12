import type { CSSProperties } from "react";
import { getLocale, getTranslations } from "next-intl/server";

import { HomeSection } from "@/components/sections/home-section";
import { TechIcon, brandColor } from "@/components/stack/tech-icon";
import { Typography } from "@/components/ui/typography";
import { localize } from "@/content/localized";
import { coreStack, logoStack, stackCount, type StackItem } from "@/content/stack";
import { cn } from "@/lib/utils";

/**
 * One row of logos sliding sideways forever. The list is rendered twice so the
 * loop is seamless; the copy is hidden from screen readers. Pauses on hover and
 * stands still for anyone who prefers reduced motion.
 */
function LogoRow({ items, reverse }: { items: StackItem[]; reverse?: boolean }) {
  return (
    <div className="group/row relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
      <div
        className={cn(
          "flex w-max animate-marquee group-hover/row:[animation-play-state:paused] motion-reduce:animate-none",
          reverse && "[animation-direction:reverse]",
        )}
      >
        {[0, 1].map((copy) => (
          <ul key={copy} aria-hidden={copy === 1} className="flex shrink-0 items-center gap-3 pr-3">
            {items.map((item) => (
              <li
                key={item.name}
                className="flex items-center gap-2 rounded-full border bg-card px-3.5 py-2 text-sm text-muted-foreground"
              >
                <TechIcon slug={item.icon!} className="size-4" />
                {item.name}
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

/**
 * The stack at a glance: the core tools as tiles that light up in their brand
 * colour on hover, then the rest drifting past in two rows, and the way
 * through to the full list on About.
 */
export async function Stack() {
  const t = await getTranslations("home.stack");
  const locale = await getLocale();
  const half = Math.ceil(logoStack.length / 2);

  return (
    <HomeSection id="stack" title={t("title")} seeAll={{ href: "/about#stack", label: t("seeAll") }}>
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {coreStack.map((item) => {
          const color = item.icon ? brandColor(item.icon) : undefined;
          return (
            <li
              key={item.name}
              style={color ? ({ "--brand-hover": color } as CSSProperties) : undefined}
              className="group flex flex-col gap-4 rounded-xl border bg-card p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-foreground/20 hover:shadow-md motion-reduce:hover:translate-y-0"
            >
              {item.icon && (
                <TechIcon
                  slug={item.icon}
                  className="size-7 transition-colors duration-300 group-hover:text-[var(--brand-hover,currentColor)]"
                />
              )}
              <div>
                <Typography variant="subtitle2" as="div">
                  {item.name}
                </Typography>
                <Typography variant="caption" as="div">
                  {localize(item.group, locale)}
                </Typography>
              </div>
            </li>
          );
        })}
      </ul>

      <div className="mt-10 space-y-3">
        <LogoRow items={logoStack.slice(0, half)} />
        <LogoRow items={logoStack.slice(half)} reverse />
      </div>

      <Typography variant="body2" color="secondary" align="center" className="mt-6">
        {t("count", { tools: stackCount.tools, areas: stackCount.areas })}
      </Typography>
    </HomeSection>
  );
}
