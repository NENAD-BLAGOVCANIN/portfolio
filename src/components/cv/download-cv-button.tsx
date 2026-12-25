import type * as React from "react";
import { Download } from "lucide-react";
import { useTranslations } from "next-intl";

import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";

/** Downloads the CV as a PDF. */
export function DownloadCvButton({ size }: Pick<React.ComponentProps<typeof Button>, "size">) {
  const t = useTranslations("layout");

  return (
    <Button size={size} variant="secondary" asChild>
      <a href={siteConfig.resumeUrl} download>
        <Download />
        {t("downloadCv")}
      </a>
    </Button>
  );
}
