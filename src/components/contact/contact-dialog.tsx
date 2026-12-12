"use client";

import * as React from "react";
import { useTranslations } from "next-intl";

import { ContactForm } from "@/components/contact/contact-form";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { siteConfig } from "@/config/site";
import type { ProjectType } from "@/lib/contact";

interface ContactDialogContextValue {
  /** Opens the contact form, with `service` already picked if given. */
  open: (service?: ProjectType) => void;
}

const ContactDialogContext = React.createContext<ContactDialogContextValue | null>(null);

export function useContactDialog(): ContactDialogContextValue {
  const context = React.useContext(ContactDialogContext);
  if (!context) throw new Error("useContactDialog must be used inside ContactDialogProvider");
  return context;
}

/**
 * The contact form as a dialog, one for the whole site. Any `ContactButton`
 * opens it; each opening starts a fresh form, so a sent message or a
 * half-filled one from before is not what the next visitor-click finds.
 */
export function ContactDialogProvider({ children }: { children: React.ReactNode }) {
  const t = useTranslations("contact");
  const [state, setState] = React.useState<{ open: boolean; service: ProjectType | ""; key: number }>({
    open: false,
    service: "",
    key: 0,
  });

  const value = React.useMemo<ContactDialogContextValue>(
    () => ({ open: (service) => setState((s) => ({ open: true, service: service ?? "", key: s.key + 1 })) }),
    [],
  );

  return (
    <ContactDialogContext.Provider value={value}>
      {children}
      <Dialog open={state.open} onOpenChange={(open) => setState((s) => ({ ...s, open }))}>
        <DialogContent className="max-h-[calc(100dvh-2rem)] overflow-y-auto sm:max-w-2xl sm:p-8">
          <DialogHeader className="pr-6 text-left">
            <DialogTitle className="text-xl font-semibold tracking-display">{t("page.title")}</DialogTitle>
            <DialogDescription>
              {t("page.description")}{" "}
              {t.rich("dialog.orEmail", {
                email: siteConfig.email,
                link: (chunks) => (
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="font-medium text-foreground underline-offset-4 hover:underline"
                  >
                    {chunks}
                  </a>
                ),
              })}
            </DialogDescription>
          </DialogHeader>
          <ContactForm key={state.key} initialService={state.service} />
        </DialogContent>
      </Dialog>
    </ContactDialogContext.Provider>
  );
}

/** A Button that opens the contact dialog instead of going anywhere. */
export function ContactButton({
  service,
  onClick,
  ...props
}: React.ComponentProps<typeof Button> & { service?: ProjectType }) {
  const { open } = useContactDialog();
  return (
    <Button
      type="button"
      {...props}
      onClick={(event) => {
        onClick?.(event);
        open(service);
      }}
    />
  );
}
