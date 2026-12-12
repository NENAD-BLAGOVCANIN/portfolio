import { BadgeCheck, Clock, Globe, Mail } from "lucide-react";
import { useTranslations } from "next-intl";

import { ContactButton } from "@/components/contact/contact-dialog";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Typography } from "@/components/ui/typography";
import { siteConfig } from "@/config/site";

/**
 * The home page's last word: a full-width band that asks for the project.
 * The dot grid runs edge to edge and the tint sets it apart from the sections
 * above; a light behind the headline keeps the text clear of the dots. The two
 * ways to get in touch sit above three reassurances.
 */
export function Contact() {
  const t = useTranslations("home.contact");

  const facts = [
    { icon: Clock, label: t("facts.reply") },
    { icon: BadgeCheck, label: t("facts.price") },
    { icon: Globe, label: t("facts.remote") },
  ];

  return (
    <section id="contact" className="relative scroll-mt-24 overflow-hidden border-t bg-muted/30 [.home-band+&]:border-t-0">
      {/* Dot grid across the whole band, softened only at its top and bottom edges. */}
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(circle,var(--border)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:linear-gradient(to_bottom,transparent,black_20%,black_80%,transparent)]"
      />
      {/* A soft light behind the headline. */}
      <div
        aria-hidden
        className="absolute top-1/2 left-1/2 h-80 w-[48rem] max-w-full -translate-x-1/2 -translate-y-1/2 rounded-full bg-background blur-3xl"
      />

      <Container className="relative py-24 lg:py-32">
        <div className="relative flex flex-col items-center text-center">
          <Typography variant="h2" align="center" className="max-w-2xl text-balance">
            {t("title")} <span className="text-muted-foreground">{t("titleMuted")}</span>
          </Typography>
          <Typography variant="lead" color="secondary" align="center" className="mt-5 text-pretty">
            {t("description")}
          </Typography>

          <div className="mt-8 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
            <ContactButton variant="primary" size="xl">
              {t("start")}
            </ContactButton>
            <Button variant="secondary" size="xl" asChild>
              <a href={`mailto:${siteConfig.email}`}>
                <Mail />
                {t("email")}
              </a>
            </Button>
          </div>

          <ul className="mt-10 flex flex-wrap justify-center gap-x-6 gap-y-3">
            {facts.map((fact) => (
              <li key={fact.label} className="flex items-center gap-2 text-sm text-muted-foreground">
                <fact.icon className="size-4 shrink-0" />
                {fact.label}
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
