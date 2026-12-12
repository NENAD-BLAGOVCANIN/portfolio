import type { Metadata } from "next";
import { Clock, Mail, MapPin } from "lucide-react";
import { getTranslations } from "next-intl/server";

import { ContactForm } from "@/components/contact/contact-form";
import { LinkedinIcon } from "@/components/icons/linkedin";
import { PageLayout } from "@/components/layout/page-layout";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Typography } from "@/components/ui/typography";
import { siteConfig } from "@/config/site";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("contact.page");
  return { title: t("title"), description: t("description") };
}

/** The form, with the direct ways to reach me and what happens next beside it. */
export default async function ContactPage() {
  const t = await getTranslations("contact");

  const direct = [
    { icon: Mail, label: t("aside.email"), value: siteConfig.email, href: `mailto:${siteConfig.email}` },
    ...(siteConfig.linkedinUrl
      ? [{ icon: LinkedinIcon, label: t("aside.linkedin"), value: "nenad-blagovcanin", href: siteConfig.linkedinUrl }]
      : []),
    { icon: Clock, label: t("aside.response"), value: t("aside.responseValue") },
    { icon: MapPin, label: t("aside.location"), value: t("aside.locationValue") },
  ];

  return (
    <PageLayout title={t("page.title")} description={t("page.description")}>
      <div className="grid gap-10 lg:grid-cols-[1fr_20rem] lg:gap-12">
        <Card className="shadow-none">
          <CardContent>
            <ContactForm />
          </CardContent>
        </Card>

        <aside className="space-y-6">
          <Typography variant="h6" as="h2">
            {t("aside.title")}
          </Typography>
          <ul className="space-y-4">
            {direct.map((item) => (
              <li key={item.label} className="flex items-start gap-3">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-md border bg-muted text-muted-foreground">
                  <item.icon className="size-4" />
                </span>
                <div className="min-w-0">
                  <Typography variant="caption" as="div">
                    {item.label}
                  </Typography>
                  {item.href ? (
                    <a
                      href={item.href}
                      {...(item.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="block truncate text-sm font-medium underline-offset-4 hover:underline"
                    >
                      {item.value}
                    </a>
                  ) : (
                    <Typography variant="small" as="div">
                      {item.value}
                    </Typography>
                  )}
                </div>
              </li>
            ))}
          </ul>

          <Separator />

          <div>
            <Typography variant="h6" as="h2">
              {t("aside.next")}
            </Typography>
            <Typography variant="body2" color="secondary" className="mt-2 text-pretty">
              {t("aside.nextBody")}
            </Typography>
          </div>
        </aside>
      </div>
    </PageLayout>
  );
}
