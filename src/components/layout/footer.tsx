import Link from "next/link";
import { useTranslations } from "next-intl";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Separator } from "@/components/ui/separator";
import { Typography } from "@/components/ui/typography";
import { NavLink } from "@/components/layout/nav-link";
import { siteConfig } from "@/config/site";

export function Footer() {
  const t = useTranslations("layout");

  return (
    <footer className="w-full border-t bg-muted/30">
      <Container className="pt-12 pb-6 lg:pt-16">
        <div className="flex flex-col justify-between gap-8 md:flex-row">
          <div className="space-y-3">
            <Link href="/" className="w-fit transition-opacity hover:opacity-80">
              <Typography as="span" variant="large">
                {siteConfig.name}
              </Typography>
            </Link>
            <Typography variant="body2" color="secondary" className="max-w-xs">
              {t("footer.tagline")}
            </Typography>
          </div>

          <nav aria-label={t("footer.nav")} className="flex flex-wrap gap-6">
            {siteConfig.nav.map((link) => (
              <NavLink key={link.href} href={link.href}>
                {t(`nav.${link.key}`)}
              </NavLink>
            ))}
          </nav>
        </div>

        <Separator className="mt-12 mb-6" />

        <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
          {/* No year: Next 16 with cacheComponents won't prerender `new Date()`. */}
          <Typography variant="caption">© {siteConfig.name}</Typography>

          <div className="flex items-center gap-1">
            {siteConfig.socials.map((social) => (
              <Button
                key={social.label}
                variant="ghost"
                size="icon-sm"
                aria-label={social.label}
                asChild
              >
                <a href={social.href} target="_blank" rel="noopener noreferrer">
                  <social.icon />
                </a>
              </Button>
            ))}
          </div>
        </div>
      </Container>
    </footer>
  );
}
