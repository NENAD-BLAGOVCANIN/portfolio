"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, FileText, Menu, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { MenuRow } from "@/components/ui/menu-row";
import { Separator } from "@/components/ui/separator";
import { Availability } from "@/components/layout/availability";
import { Monogram } from "@/components/layout/monogram";
import { NavLink } from "@/components/layout/nav-link";
import { ThemeMenuRows, ThemeToggle } from "@/components/layout/theme-toggle";
import { siteConfig } from "@/config/site";
import { useActiveSection } from "@/hooks/use-active-section";
import { cn } from "@/lib/utils";

const SECTION_IDS = siteConfig.nav.flatMap((link) => (link.section ? [link.section] : []));

/**
 * Mark on the left, nav centred, actions held right: a `1fr auto 1fr` grid on
 * wide screens, and a menu button that opens the same links below it on small
 * ones. Transparent at the top of the page, frosted once you scroll.
 *
 * Right-hand side, in order of how much it asks of the visitor: a status pill
 * (read only), the theme toggle, the résumé (one click, no commitment), and
 * the one brand-coloured action on the page - get in touch.
 */
export function Header({ className }: { className?: string }) {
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
          aria-label="Main"
          className="flex items-center justify-between lg:grid lg:grid-cols-[1fr_auto_1fr]"
        >
          <Monogram />

          <ul className="hidden items-center gap-1 lg:flex">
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
                    {link.label}
                  </NavLink>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2 lg:justify-self-end">
            <Availability className="hidden xl:inline-flex" />
            <ThemeToggle className="hidden lg:inline-flex" />

            <Button variant="secondary" asChild className="hidden lg:inline-flex">
              <a href={siteConfig.resumeUrl} target="_blank" rel="noopener noreferrer">
                <FileText />
                Résumé
              </a>
            </Button>

            <Button asChild className="hidden md:inline-flex">
              <Link href="/#contact">
                Get in touch
                <ArrowRight />
              </Link>
            </Button>

            <Button
              variant="ghost"
              size="icon-lg"
              className="-mr-2 lg:hidden"
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMenuOpen}
              onClick={() => setIsMenuOpen((open) => !open)}
              icon={isMenuOpen ? X : Menu}
            />
          </div>
        </nav>

        {isMenuOpen && (
          <div className="lg:hidden">
            <Separator className="my-4" />

            <Availability className="mb-3" />

            <div className="flex flex-col gap-0.5">
              {siteConfig.nav.map((link) => (
                <MenuRow key={link.href} href={link.href} onClick={close}>
                  {link.label}
                </MenuRow>
              ))}
            </div>

            <Separator className="my-4" />

            <div className="flex flex-col gap-2">
              <Button asChild className="w-full">
                <Link href="/#contact" onClick={close}>
                  Get in touch
                  <ArrowRight />
                </Link>
              </Button>
              <Button variant="secondary" asChild className="w-full">
                <a href={siteConfig.resumeUrl} target="_blank" rel="noopener noreferrer">
                  <FileText />
                  Résumé
                </a>
              </Button>
            </div>

            <Separator className="my-4" />

            <ThemeMenuRows />
          </div>
        )}
      </Container>
    </header>
  );
}
