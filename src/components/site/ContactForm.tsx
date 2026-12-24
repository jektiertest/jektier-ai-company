import { useMutation } from "@tanstack/react-query";
import { useLocation } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { CircleAlert, CircleCheck } from "lucide-react";
import { useId, useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { copy, form, leadWhatsappMessage, whatsappLink } from "@/content/site";
import { cleanWhatsapp, WHATSAPP_PATTERN } from "@/lib/lead-schema";
import { submitLead } from "@/lib/leads.functions";

import { T } from "./Text";
import { WhatsAppButton } from "./WhatsAppButton";

// Static hosting (GitHub Pages) has no server to save a lead, so the form hands the
// same request to WhatsApp instead of failing. Set at build time by the Pages build.
const STATIC_FORM = (import.meta as unknown as { env?: Record<string, string | undefined> }).env
  ?.VITE_STATIC_FORM === "1";

const fieldClass =
  "mt-1.5 block min-h-11 w-full rounded-xl border border-input bg-background px-4 py-2.5 text-base text-foreground transition-colors duration-200 placeholder:text-muted-foreground focus-visible:border-primary";

type Errors = Partial<Record<"name" | "whatsapp" | "business", string>>;

export function ContactForm() {
  const id = useId();
  const pathname = useLocation({ select: (l) => l.pathname });
  const save = useServerFn(submitLead);

  const [name, setName] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [business, setBusiness] = useState("");
  const [note, setNote] = useState("");
  const [website, setWebsite] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "saved" | "failed" | "whatsapp">("idle");

  const mutation = useMutation({
    mutationFn: save,
    onSuccess: (result) => setStatus(result.ok ? "saved" : "failed"),
    onError: () => setStatus("failed"),
  });

  const details = {
    name: name.trim(),
    whatsapp: whatsapp.trim(),
    business: business.trim(),
    ...(note.trim() ? { note: note.trim() } : {}),
  };

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    const next: Errors = {};
    if (!details.name) next.name = form.errors.name;
    if (!WHATSAPP_PATTERN.test(details.whatsapp)) next.whatsapp = form.errors.whatsapp;
    if (!details.business) next.business = form.errors.business;
    setErrors(next);
    if (Object.keys(next).length > 0) return;
    setStatus("idle");
    if (STATIC_FORM) {
      window.open(whatsappLink(leadWhatsappMessage(details)), "_blank", "noopener,noreferrer");
      setStatus("whatsapp");
      return;
    }
    mutation.mutate({ data: { ...details, page: pathname, ...(website ? { website } : {}) } });
  }

  if (status === "whatsapp") {
    return (
      <div className="fade-up rounded-2xl border border-border bg-card p-5 md:p-6" role="status">
        <p className="flex items-start gap-2 font-semibold">
          <CircleCheck className="mt-1.5 size-5 shrink-0 text-highlight" strokeWidth={1.5} aria-hidden="true" />
          <span>
            <T>{form.staticSent}</T>
          </span>
        </p>
        <WhatsAppButton
          className="mt-4 w-full sm:w-auto"
          variant="outline"
          label={form.sendOnWhatsapp}
          message={leadWhatsappMessage(details)}
        />
      </div>
    );
  }

  if (status === "saved") {
    return (
      <div className="fade-up rounded-2xl border border-border bg-card p-5 md:p-6" role="status">
        <p className="flex items-start gap-2 font-semibold">
          <CircleCheck className="mt-1.5 size-5 shrink-0 text-highlight" strokeWidth={1.5} aria-hidden="true" />
          <span>
            <T>{copy.formSuccess}</T>
          </span>
        </p>
        <WhatsAppButton
          className="mt-4 w-full sm:w-auto"
          variant="outline"
          label={form.sendOnWhatsapp}
          message={leadWhatsappMessage(details)}
        />
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="rounded-2xl border border-border bg-card p-5 md:p-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor={`${id}-name`} className="text-sm font-medium">
            {form.name}
          </label>
          <input
            id={`${id}-name`}
            name="name"
            autoComplete="name"
            required
            maxLength={100}
            value={name}
            onChange={(e) => setName(e.target.value)}
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={errors.name ? `${id}-name-error` : undefined}
            className={fieldClass}
          />
          {errors.name ? (
            <p id={`${id}-name-error`} className="mt-1 text-sm text-destructive">
              {errors.name}
            </p>
          ) : null}
        </div>
        <div>
          <label htmlFor={`${id}-whatsapp`} className="text-sm font-medium">
            {form.whatsapp}
          </label>
          <input
            id={`${id}-whatsapp`}
            name="whatsapp"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            dir="ltr"
            required
            maxLength={16}
            value={whatsapp}
            onChange={(e) => setWhatsapp(cleanWhatsapp(e.target.value))}
            aria-invalid={errors.whatsapp ? true : undefined}
            aria-describedby={errors.whatsapp ? `${id}-whatsapp-error` : undefined}
            className={`${fieldClass} num text-right`}
          />
          {errors.whatsapp ? (
            <p id={`${id}-whatsapp-error`} className="mt-1 text-sm text-destructive">
              {errors.whatsapp}
            </p>
          ) : null}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor={`${id}-business`} className="text-sm font-medium">
            {form.business}
          </label>
          <input
            id={`${id}-business`}
            name="business"
            required
            maxLength={150}
            value={business}
            onChange={(e) => setBusiness(e.target.value)}
            aria-invalid={errors.business ? true : undefined}
            aria-describedby={errors.business ? `${id}-business-error` : undefined}
            className={fieldClass}
          />
          {errors.business ? (
            <p id={`${id}-business-error`} className="mt-1 text-sm text-destructive">
              {errors.business}
            </p>
          ) : null}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor={`${id}-note`} className="text-sm font-medium">
            {form.note}
          </label>
          <textarea
            id={`${id}-note`}
            name="note"
            rows={3}
            maxLength={1000}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            className={fieldClass}
          />
        </div>
      </div>

      {/* Honeypot: hidden from people and from assistive technology. */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor={`${id}-website`}>website</label>
        <input
          id={`${id}-website`}
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      {status === "failed" ? (
        <div className="fade-up mt-4 rounded-xl border border-destructive/50 p-4" role="alert">
          <p className="flex items-start gap-2 text-sm">
            <CircleAlert className="mt-1 size-4 shrink-0 text-destructive" strokeWidth={1.5} aria-hidden="true" />
            <span>{copy.formFailure}</span>
          </p>
          <WhatsAppButton
            className="mt-3 w-full sm:w-auto"
            label={form.sendOnWhatsapp}
            message={leadWhatsappMessage(details)}
          />
        </div>
      ) : null}

      <Button type="submit" className="mt-5 w-full sm:w-auto" disabled={mutation.isPending}>
        {mutation.isPending ? form.sending : form.submit}
      </Button>
    </form>
  );
}
