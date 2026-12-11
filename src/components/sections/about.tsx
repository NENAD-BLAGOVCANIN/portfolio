import { useTranslations } from "next-intl";

import { Section, SectionHeader } from "@/components/ui/section";
import { Typography } from "@/components/ui/typography";

/** Placeholder copy until the real details are in - see `home.about`. */
export function About() {
  const t = useTranslations("home.about");

  return (
    <Section id="about" background="muted">
      <SectionHeader title={t("title")} />
      <div className="mx-auto max-w-2xl space-y-4">
        <Typography variant="body1" color="secondary" align="center">
          {t("body")}
        </Typography>
      </div>
    </Section>
  );
}
