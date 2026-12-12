"use client";

import * as React from "react";
import { useSearchParams } from "next/navigation";
import { AlertCircle, CheckCircle2, Send } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Typography } from "@/components/ui/typography";
import { siteConfig } from "@/config/site";
import { localize } from "@/content/localized";
import { services } from "@/content/services";
import {
  BUDGETS,
  CONTACT_LIMITS,
  HONEYPOT_FIELD,
  PROJECT_TYPES,
  TIMELINES,
  type Budget,
  type ContactError,
  type ContactRequest,
  type ContactResponse,
  type ProjectType,
  type Timeline,
} from "@/lib/contact";
import { cn } from "@/lib/utils";

type State =
  | { status: "editing" }
  | { status: "sending" }
  | { status: "sent"; email: string }
  | { status: "failed"; error: ContactError };

/** A row of toggle chips where at most one is picked; picking it again clears it. */
function Choices<T extends string>({
  legend,
  options,
  value,
  onChange,
}: {
  legend: string;
  options: { id: T; label: string }[];
  value: T | "";
  onChange: (value: T | "") => void;
}) {
  return (
    <fieldset className="space-y-2.5">
      <Label asChild>
        <legend>{legend}</legend>
      </Label>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => {
          const selected = value === option.id;
          return (
            <button
              key={option.id}
              type="button"
              aria-pressed={selected}
              onClick={() => onChange(selected ? "" : option.id)}
              className={cn(
                "h-9 cursor-pointer rounded-md border px-3 text-sm transition-colors outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50",
                selected
                  ? "border-primary bg-primary text-primary-foreground"
                  : "bg-background hover:bg-accent hover:text-accent-foreground",
              )}
            >
              {option.label}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}

/**
 * Posts to `app/api/contact`, which emails it. Says it was sent only once the
 * server has accepted it. `?service=<id>` from the Services page preselects
 * the project type.
 */
function ContactFormFields() {
  const t = useTranslations("contact.form");
  const locale = useLocale();
  const params = useSearchParams();

  const initial = params.get("service") ?? "";
  const [projectType, setProjectType] = React.useState<ProjectType | "">(
    (PROJECT_TYPES as string[]).includes(initial) ? (initial as ProjectType) : "",
  );
  const [budget, setBudget] = React.useState<Budget | "">("");
  const [timeline, setTimeline] = React.useState<Timeline | "">("");
  const [state, setState] = React.useState<State>({ status: "editing" });
  const [startedAt] = React.useState(() => Date.now());

  const projectOptions = PROJECT_TYPES.map((id) => ({
    id,
    label:
      id === "other"
        ? t("projectTypes.other")
        : localize(services.find((service) => service.id === id)!.title, locale),
  }));

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const field = (name: string) => String(data.get(name) ?? "");
    const message: ContactRequest = {
      name: field("name"),
      email: field("email"),
      company: field("company"),
      projectType,
      budget,
      timeline,
      message: field("message"),
      website: field(HONEYPOT_FIELD),
      startedAt,
    };

    setState({ status: "sending" });
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(message),
      });
      const result = (await response.json().catch(() => ({ ok: false }))) as ContactResponse;
      setState(
        result.ok
          ? { status: "sent", email: message.email }
          : { status: "failed", error: result.error ?? "unavailable" },
      );
    } catch {
      setState({ status: "failed", error: "unavailable" });
    }
  };

  if (state.status === "sent") {
    return (
      <div className="flex flex-col items-center py-16 text-center" role="status">
        <CheckCircle2 className="size-10" strokeWidth={1.5} />
        <Typography variant="h4" className="mt-4">
          {t("sent.title")}
        </Typography>
        <Typography variant="body2" color="secondary" className="mt-2 max-w-sm">
          {t("sent.description", { email: state.email })}
        </Typography>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-7">
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="name">{t("name")}</Label>
          <Input id="name" name="name" required maxLength={CONTACT_LIMITS.name} autoComplete="name" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">{t("email")}</Label>
          <Input id="email" name="email" type="email" required maxLength={CONTACT_LIMITS.email} autoComplete="email" />
        </div>
        <div className="space-y-2 sm:col-span-2">
          <Label htmlFor="company">{t("company")}</Label>
          <Input
            id="company"
            name="company"
            maxLength={CONTACT_LIMITS.company}
            autoComplete="organization"
            placeholder={t("companyPlaceholder")}
          />
        </div>
      </div>

      {/* The honeypot: out of sight and out of the tab order, so only bots fill it in. */}
      <div aria-hidden="true" className="absolute -left-[10000px] size-px overflow-hidden">
        <label htmlFor={HONEYPOT_FIELD}>{t("honeypot")}</label>
        <input id={HONEYPOT_FIELD} name={HONEYPOT_FIELD} type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <Choices legend={t("projectType")} options={projectOptions} value={projectType} onChange={setProjectType} />
      <Choices
        legend={t("budget")}
        options={BUDGETS.map((id) => ({ id, label: t(`budgets.${id}`) }))}
        value={budget}
        onChange={setBudget}
      />
      <Choices
        legend={t("timeline")}
        options={TIMELINES.map((id) => ({ id, label: t(`timelines.${id}`) }))}
        value={timeline}
        onChange={setTimeline}
      />

      <div className="space-y-2">
        <Label htmlFor="message">{t("message")}</Label>
        <Textarea
          id="message"
          name="message"
          required
          rows={6}
          maxLength={CONTACT_LIMITS.message}
          placeholder={t("messagePlaceholder")}
        />
      </div>

      {state.status === "failed" && (
        <div role="alert" className="flex items-start gap-3 rounded-lg border border-destructive/40 bg-destructive/5 p-4">
          <AlertCircle className="mt-0.5 size-5 shrink-0 text-destructive" strokeWidth={1.75} />
          <Typography variant="body2">
            {t(`errors.${state.error}`)}{" "}
            {t.rich("writeToMe", {
              email: siteConfig.email,
              link: (chunks) => (
                <a href={`mailto:${siteConfig.email}`} className="font-medium underline underline-offset-4">
                  {chunks}
                </a>
              ),
            })}
          </Typography>
        </div>
      )}

      <div className="flex flex-col-reverse gap-4 sm:flex-row sm:items-center sm:justify-between">
        <Typography variant="caption">{t("privacy")}</Typography>
        <Button type="submit" variant="primary" size="lg" disabled={state.status === "sending"}>
          <Send />
          {state.status === "sending" ? t("sending") : t("send")}
        </Button>
      </div>
    </form>
  );
}

/** `useSearchParams` needs a Suspense boundary to prerender the page. */
export function ContactForm() {
  return (
    <React.Suspense>
      <ContactFormFields />
    </React.Suspense>
  );
}
