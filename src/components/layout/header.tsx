"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Menu, X } from "lucide-react";
import { useTranslations } from "next-intl";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { MenuRow } from "@/components/ui/menu-row";
import { Separator } from "@/components/ui/separator";
import {
  LanguageMenuRows,
  LanguageSwitcher,
} from "@/components/layout/language-switcher";
import { NavLink } from "@/components/layout/nav-link";
import { ThemeMenuRows, ThemeToggle } from "@/components/layout/theme-toggle";
import { siteConfig } from "@/config/site";
import { useActiveSection } from "@/hooks/use-active-section";
import { cn } from "@/lib/utils";

const SECTION_IDS = siteConfig.nav.flatMap((link) => (link.section ? [link.section] : []));

/**
 * Section links on the left; language, theme and Contact on the right. Below
 * `lg` the links, language and theme fold into a menu under the bar.
 * Transparent at the top of the page, frosted once you scroll.
 */
export function Header({ className }: { className?: string }) {
  const t = useTranslations("layout");
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = React.useState(false);
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const activeSection = useActiveSection(SECTION_IDS);

  React.useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);

    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isActive = (link: (typeof siteConfig.nav)[number]) =>
    link.section ? pathname === "/" && activeSection === link.section : pathname.startsWith(link.href);

  const close = () => setIsMenuOpen(false);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300",
        isScrolled || isMenuOpen
          ? "border-b bg-background/80 backdrop-blur-lg"
          : "border-b border-transparent bg-transparent",
        className,
      )}
    >
      <Container className="py-3.5">
        <nav
          aria-label={t("header.primaryNav")}
          className="flex items-center justify-between gap-6"
        >
          <ul className="hidden items-center gap-1 lg:-ml-3 lg:flex">
            {siteConfig.nav.map((link) => {
              const active = isActive(link);
              return (
                <li key={link.href}>
                  <NavLink
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "rounded-md px-3 py-2 hover:bg-accent/60",
                      active && "bg-accent text-foreground",
                    )}
                  >
                    {t(`nav.${link.key}`)}
                  </NavLink>
                </li>
              );
            })}
          </ul>

          <div className="ml-auto flex items-center gap-2">
            <LanguageSwitcher className="hidden lg:inline-flex" />
            <ThemeToggle className="hidden lg:inline-flex" />

            <Button asChild className="hidden md:inline-flex">
              <Link href={siteConfig.contactHref}>
                {t("header.contact")}
                <ArrowRight />
              </Link>
            </Button>

            <Button
              variant="ghost"
              size="icon-lg"
              className="-mr-2 lg:hidden"
              aria-label={isMenuOpen ? t("header.closeMenu") : t("header.openMenu")}
              aria-expanded={isMenuOpen}
              onClick={() => setIsMenuOpen((open) => !open)}
              icon={isMenuOpen ? X : Menu}
            />
          </div>
        </nav>

        {isMenuOpen && (
          <div className="lg:hidden">
            <Separator className="my-4" />

            <div className="flex flex-col gap-0.5">
              {siteConfig.nav.map((link) => (
                <MenuRow key={link.href} href={link.href} onClick={close}>
                  {t(`nav.${link.key}`)}
                </MenuRow>
              ))}
            </div>

            <Separator className="my-4" />

            <Button asChild className="w-full">
              <Link href={siteConfig.contactHref} onClick={close}>
                {t("header.contact")}
                <ArrowRight />
              </Link>
            </Button>

            <Separator className="my-4" />

            <LanguageMenuRows />

            <Separator className="my-4" />

            <ThemeMenuRows />
          </div>
        )}
      </Container>
    </header>
  );
}
