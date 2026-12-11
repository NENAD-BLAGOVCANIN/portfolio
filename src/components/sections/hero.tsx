import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Briefcase, Globe, Mail, MapPin } from "lucide-react";
import { getTranslations } from "next-intl/server";

import portrait from "@/assets/portrait.webp";
import { LinkedinIcon } from "@/components/icons/linkedin";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/ui/section";
import { Typography } from "@/components/ui/typography";
import { siteConfig } from "@/config/site";
import { getYearsOfExperience } from "@/lib/experience";

/**
 * Written for someone reviewing an application: who, what role, how long,
 * where, and with what - readable in the few seconds before they scroll.
 */
export async function Hero() {
  const t = await getTranslations("home.hero");
  const years = await getYearsOfExperience();

  const facts = [
    { icon: Briefcase, label: t("experience", { years }) },
    { icon: MapPin, label: t("location") },
    { icon: Globe, label: t("remote") },
  ];

  return (
    <Section size="lg" className="overflow-hidden pt-8 sm:pt-20">
      <div className="grid items-center gap-6 sm:gap-10 lg:grid-cols-[1fr_auto] lg:gap-16">
        <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
          <Badge variant="secondary" className="mb-5">
            {t("badge")}
          </Badge>

          <Typography variant="h1" align="center" className="text-balance lg:text-left">
            {t.rich("title", {
              name: siteConfig.name,
              brand: (chunks) => (
                <Typography as="span" variant="h1" color="brand">
                  {chunks}
                </Typography>
              ),
            })}
          </Typography>

          <Typography
            variant="lead"
            color="secondary"
            align="center"
            className="mt-5 max-w-2xl text-pretty lg:mx-0 lg:text-left"
          >
            {t("lead")}
          </Typography>

          <ul className="mt-6 flex flex-wrap justify-center gap-x-5 gap-y-2 lg:justify-start">
            {facts.map((fact) => (
              <li key={fact.label} className="flex items-center gap-1.5 text-sm text-muted-foreground">
                <fact.icon className="size-4 shrink-0" />
                {fact.label}
              </li>
            ))}
          </ul>

          {/* The icon goes inside the Link: `asChild` passes the caller's own
              element through and drops the icon props. */}
          <div className="mt-8 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
            <Button size="lg" asChild>
              <Link href="/projects">
                {t("viewProjects")}
                <ArrowRight />
              </Link>
            </Button>
            <Button size="lg" variant="secondary" asChild>
              <a href={`mailto:${siteConfig.email}`}>
                <Mail />
                {t("email")}
              </a>
            </Button>
            {siteConfig.linkedinUrl && (
              <Button size="lg" variant="secondary" asChild>
                <a href={siteConfig.linkedinUrl} target="_blank" rel="noopener noreferrer">
                  <LinkedinIcon />
                  {t("linkedin")}
                </a>
              </Button>
            )}
          </div>

          <div className="mt-10 flex flex-col items-center gap-3 border-t pt-6 lg:items-start">
            <Typography variant="overline">{t("stack")}</Typography>
            <ul className="flex flex-wrap justify-center gap-2 lg:justify-start">
              {siteConfig.stack.map((tech) => (
                <li key={tech}>
                  <Badge variant="outline" className="px-2.5 py-1 text-sm font-normal">
                    {tech}
                  </Badge>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/*
         * No frame: the photo is cut out of its background and fades out at
         * the shoulders, so it sits straight on the page in either theme. The
         * blurred brand glow behind it is what holds it in place.
         * On small screens it comes first, above the heading.
         */}
        <div className="relative -order-1 mx-auto w-28 sm:w-40 lg:order-none lg:mr-8 lg:w-52 xl:w-60">
          <div
            aria-hidden
            className="absolute inset-x-[8%] top-[12%] bottom-[18%] rounded-full bg-brand/25 blur-3xl dark:bg-brand/20"
          />
          <Image
            src={portrait}
            alt={t("portraitAlt", { name: siteConfig.name })}
            preload
            sizes="(min-width: 1280px) 240px, (min-width: 1024px) 208px, 160px"
            className="relative mx-auto h-auto max-h-[50svh] w-auto"
          />
        </div>
      </div>
    </Section>
  );
}
