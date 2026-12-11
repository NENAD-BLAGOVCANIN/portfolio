import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";

import portrait from "@/assets/portrait.webp";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/ui/section";
import { Typography } from "@/components/ui/typography";
import { siteConfig } from "@/config/site";

export function Hero() {
  const t = useTranslations("home.hero");

  return (
    <Section size="xl" className="overflow-hidden">
      <div className="grid items-center gap-10 lg:grid-cols-[1fr_auto] lg:gap-16">
        <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
          <Badge variant="secondary" className="mb-6">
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
            className="mt-6 max-w-xl text-pretty lg:mx-0 lg:text-left"
          >
            {t("lead")}
          </Typography>

          {/* The icon goes inside the Link: `asChild` passes the caller's own
              element through and drops the icon props. */}
          <div className="mt-8 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
            <Button size="lg" asChild>
              <Link href="/#work">
                {t("viewProjects")}
                <ArrowRight />
              </Link>
            </Button>
            <Button size="lg" variant="secondary" asChild>
              <Link href={siteConfig.contactHref}>{t("getInTouch")}</Link>
            </Button>
          </div>
        </div>

        {/*
         * No frame: the photo is cut out of its background and fades out at
         * the shoulders, so it sits straight on the page in either theme. The
         * blurred brand glow behind it is what holds it in place.
         * On small screens it comes first, above the heading.
         */}
        <div className="relative -order-1 mx-auto w-32 sm:w-40 lg:order-none lg:mr-8 lg:w-52 xl:w-60">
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
