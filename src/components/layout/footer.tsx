import Link from "next/link";
import { useTranslations } from "next-intl";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/config/site";

/**
 * The social icons, one quiet link to how the site is built, and the business
 * behind it: the header already carries the navigation.
 */
export function Footer() {
  const t = useTranslations("layout.footer");

  return (
    <footer className="w-full border-t">
      <Container className="flex flex-col items-center gap-3 py-6">
        <div className="flex justify-center gap-1">
          {siteConfig.socials.map((social) => {
            const external = social.href.startsWith("http");
            return (
              <Button key={social.label} variant="ghost" size="icon" aria-label={social.label} asChild>
                <a
                  href={social.href}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                >
                  <social.icon className="size-5" />
                </a>
              </Button>
            );
          })}
        </div>
        <Link
          href="/colophon"
          className="text-xs text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline"
        >
          {t("colophon")}
        </Link>
        <p className="text-xs text-muted-foreground">{t("business", { company: siteConfig.company })}</p>
      </Container>
    </footer>
  );
}
