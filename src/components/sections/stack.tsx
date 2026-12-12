import { useTranslations } from "next-intl";

import { HomeSection } from "@/components/sections/home-section";
import { Badge } from "@/components/ui/badge";
import { coreStack } from "@/content/stack";

/** The core of the stack, with the way through to the full list on About. */
export function Stack() {
  const t = useTranslations("home.stack");

  return (
    <HomeSection id="stack" title={t("title")} seeAll={{ href: "/about#stack", label: t("seeAll") }}>
      <ul className="flex flex-wrap gap-2">
        {coreStack.map((name) => (
          <li key={name}>
            <Badge variant="secondary" className="h-9 rounded-full px-4 text-sm font-normal">
              {name}
            </Badge>
          </li>
        ))}
      </ul>
    </HomeSection>
  );
}
