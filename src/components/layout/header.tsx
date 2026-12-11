"use client";

import * as React from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { MenuRow } from "@/components/ui/menu-row";
import { Separator } from "@/components/ui/separator";
import { Typography } from "@/components/ui/typography";
import { NavLink } from "@/components/layout/nav-link";
import { ThemeMenuRows, ThemeToggle } from "@/components/layout/theme-toggle";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

/**
 * Name on the left, nav centred, actions held right: a `1fr auto 1fr` grid on
 * wide screens, and a menu button that opens the same links below it on small
 * ones. Transparent at the top of the page, frosted once you scroll.
 */
export function Header({ className }: { className?: string }) {
  const [isScrolled, setIsScrolled] = React.useState(false);
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);

    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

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
      <Container className="py-4">
        <nav className="flex items-center justify-between lg:grid lg:grid-cols-[1fr_auto_1fr]">
          <Link href="/" className="w-fit transition-opacity hover:opacity-80">
            <Typography as="span" variant="large">
              {siteConfig.name}
            </Typography>
          </Link>

          <div className="hidden items-center gap-8 lg:flex">
            {siteConfig.nav.map((link) => (
              <NavLink key={link.href} href={link.href}>
                {link.label}
              </NavLink>
            ))}
          </div>

          <div className="flex items-center gap-2 lg:justify-self-end lg:gap-3">
            <ThemeToggle className="hidden lg:inline-flex" />

            <Button asChild className="hidden md:inline-flex">
              <Link href="/#contact">Get in touch</Link>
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

            <div className="flex flex-col gap-0.5">
              {siteConfig.nav.map((link) => (
                <MenuRow key={link.href} href={link.href} onClick={close}>
                  {link.label}
                </MenuRow>
              ))}
            </div>

            <Separator className="my-4" />

            <Button asChild className="w-full">
              <Link href="/#contact" onClick={close}>
                Get in touch
              </Link>
            </Button>

            <Separator className="my-4" />

            <ThemeMenuRows />
          </div>
        )}
      </Container>
    </header>
  );
}
