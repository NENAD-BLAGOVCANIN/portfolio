import Link from "next/link";
import { Great_Vibes } from "next/font/google";
import { useTranslations } from "next-intl";

import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

const signatureFont = Great_Vibes({ weight: "400", subsets: ["latin"] });

/**
 * The site's mark: the name written as a signature, linking home. It takes
 * the text colour, so it follows the theme.
 */
export function Monogram({ className }: { className?: string }) {
  const t = useTranslations("layout");

  return (
    <Link
      href="/"
      aria-label={`${siteConfig.name}, ${t("header.home")}`}
      className={cn(
        signatureFont.className,
        // Great Vibes carries far more ascent than descent, so its ink sits
        // ~0.1em above the centre of its line box; nudge it back down.
        "block w-fit translate-y-[0.1em] text-[2rem] leading-none whitespace-nowrap text-foreground transition-opacity hover:opacity-70",
        className,
      )}
    >
      <span aria-hidden>NenadB</span>
    </Link>
  );
}
