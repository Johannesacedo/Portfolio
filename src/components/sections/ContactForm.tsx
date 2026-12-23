"use client";

import { startTransition, useActionState, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";
import { submitContact } from "@/app/actions/contact";
import {
  contactLimits,
  validateContact,
  validateField,
  type ContactErrors,
  type ContactField,
  type ContactFormState,
  type ContactValues,
} from "@/lib/contact";
import { buttonClasses } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const initialState: ContactFormState = { status: "idle", message: "" };
const emptyValues: ContactValues = { name: "", email: "", subject: "", message: "" };
const fieldOrder: ContactField[] = ["name", "email", "subject", "message"];

const inputClasses =
  "w-full rounded-xl border bg-background/60 px-4 py-3 text-sm text-foreground placeholder:text-muted/60 transition-colors outline-none focus:border-accent focus:ring-4 focus:ring-accent/15";

export function ContactForm() {
  const [state, dispatch, pending] = useActionState(submitContact, initialState);
  const [values, setValues] = useState<ContactValues>(emptyValues);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [touched, setTouched] = useState<Partial<Record<ContactField, boolean>>>({});
  const formRef = useRef<HTMLFormElement>(null);
  const [lastHandled, setLastHandled] = useState<ContactFormState>(initialState);

  // Sync server results into local form state once per response.
  if (state !== lastHandled) {
    setLastHandled(state);
    if (state.status === "success") {
      setValues(emptyValues);
      setErrors({});
      setTouched({});
    } else if (state.status === "error" && state.errors) {
      setErrors(state.errors);
    }
  }

  useEffect(() => {
    if (state.status === "error" && state.errors) {
      const firstInvalid = fieldOrder.find((field) => state.errors?.[field]);
      if (firstInvalid) formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
    }
  }, [state]);

  const update = (field: ContactField, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    if (touched[field]) setErrors((current) => ({ ...current, [field]: validateField(field, value) }));
  };

  const blur = (field: ContactField) => {
    setTouched((current) => ({ ...current, [field]: true }));
    setErrors((current) => ({ ...current, [field]: validateField(field, values[field]) }));
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validateContact(values);
    setErrors(nextErrors);
    setTouched({ name: true, email: true, subject: true, message: true });
    const firstInvalid = fieldOrder.find((field) => nextErrors[field]);
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }
    const formData = new FormData(event.currentTarget);
    startTransition(() => dispatch(formData));
  };

  const fieldProps = (field: ContactField) => ({
    id: `contact-${field}`,
    name: field,
    value: values[field],
    onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => update(field, event.target.value),
    onBlur: () => blur(field),
    "aria-invalid": Boolean(errors[field]) || undefined,
    "aria-describedby": errors[field] ? `contact-${field}-error` : undefined,
    className: cn(inputClasses, errors[field] ? "border-red-500/70" : "border-border-strong"),
  });

  const fieldError = (field: ContactField) =>
    errors[field] ? (
      <p id={`contact-${field}-error`} className="mt-1.5 flex items-center gap-1 text-xs text-red-500">
        <AlertCircle className="h-3.5 w-3.5" aria-hidden />
        {errors[field]}
      </p>
    ) : null;

  return (
    <form ref={formRef} onSubmit={handleSubmit} noValidate className="space-y-5" aria-describedby="contact-status">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="mb-1.5 block text-sm font-medium">
            Name <span className="text-accent" aria-hidden>*</span>
          </label>
          <input type="text" autoComplete="name" placeholder="Jane Doe" maxLength={contactLimits.name.max} required {...fieldProps("name")} />
          {fieldError("name")}
        </div>
        <div>
          <label htmlFor="contact-email" className="mb-1.5 block text-sm font-medium">
            Email <span className="text-accent" aria-hidden>*</span>
          </label>
          <input type="email" autoComplete="email" inputMode="email" placeholder="jane@company.com" maxLength={contactLimits.email.max} required {...fieldProps("email")} />
          {fieldError("email")}
        </div>
      </div>

      <div>
        <label htmlFor="contact-subject" className="mb-1.5 block text-sm font-medium">
          Subject <span className="text-accent" aria-hidden>*</span>
        </label>
        <input type="text" placeholder="Senior .NET role / Project inquiry" maxLength={contactLimits.subject.max} required {...fieldProps("subject")} />
        {fieldError("subject")}
      </div>

      <div>
        <div className="mb-1.5 flex items-baseline justify-between">
          <label htmlFor="contact-message" className="block text-sm font-medium">
            Message <span className="text-accent" aria-hidden>*</span>
          </label>
          <span className="font-mono text-[11px] text-muted" aria-hidden>
            {values.message.length}/{contactLimits.message.max}
          </span>
        </div>
        <textarea
          rows={6}
          placeholder="Tell me about your project, timeline, and goals…"
          maxLength={contactLimits.message.max}
          required
          {...fieldProps("message")}
          className={cn(fieldProps("message").className, "resize-y")}
        />
        {fieldError("message")}
      </div>

      {/* Honeypot for bots. display:none and a neutral name keep autofill and password managers from filling it. */}
      <div className="hidden" aria-hidden>
        <label htmlFor="gotcha">Leave this field empty</label>
        <input id="gotcha" type="text" name="_gotcha" tabIndex={-1} autoComplete="off" />
      </div>

      <div id="contact-status" aria-live="polite">
        <AnimatePresence mode="wait">
          {state.status !== "idle" && state === lastHandled && !pending && (
            <motion.div
              key={state.status + state.message}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              role={state.status === "error" ? "alert" : "status"}
              className={cn(
                "flex items-start gap-3 rounded-xl border p-4 text-sm",
                state.status === "success"
                  ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                  : "border-red-500/30 bg-red-500/10 text-red-700 dark:text-red-300",
              )}
            >
              {state.status === "success" ? (
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
              ) : (
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
              )}
              {state.message}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <button type="submit" disabled={pending} className={buttonClasses("primary", "lg", "w-full sm:w-auto")}>
        {pending ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
            Sending…
          </>
        ) : (
          <>
            Send Message
            <Send className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
          </>
        )}
      </button>
    </form>
  );
}
