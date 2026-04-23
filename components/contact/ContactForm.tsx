"use client";

import { useActionState } from "react";
import { submitContact, type ContactResult } from "@/app/actions/contact";
import { useI18n } from "@/components/i18n/I18nProvider";
import { Button } from "@/components/ui/Button";

const initial: ContactResult | null = null;

function Field({
  id,
  label,
  name,
  type = "text",
  required,
  rows,
  placeholder,
  min,
  max,
  step,
}: {
  id: string;
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  rows?: number;
  placeholder?: string;
  min?: number | string;
  max?: number | string;
  step?: number | string;
}) {
  return (
    <div className="space-y-2">
      <label htmlFor={id} className="block text-sm font-semibold text-foreground">
        {label}
        {required ? <span className="text-accent"> *</span> : null}
      </label>
      {rows ? (
        <textarea
          id={id}
          name={name}
          required={required}
          rows={rows}
          placeholder={placeholder}
          className="w-full rounded-lg border border-border bg-white px-4 py-3 text-[15px] text-foreground shadow-sm placeholder:text-muted/80 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30"
        />
      ) : (
        <input
          id={id}
          name={name}
          type={type}
          required={required}
          placeholder={placeholder}
          min={min}
          max={max}
          step={step}
          className="w-full rounded-lg border border-border bg-white px-4 py-3 text-[15px] text-foreground shadow-sm placeholder:text-muted/80 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30"
        />
      )}
    </div>
  );
}

export function ContactForm() {
  const [state, formAction, pending] = useActionState(submitContact, initial);
  const { dict } = useI18n();

  return (
    <form
      id="form"
      action={formAction}
      className="space-y-6"
      noValidate={false}
      aria-describedby={state && !state.ok ? "form-error" : undefined}
    >
      <div className="grid gap-6 sm:grid-cols-2">
        <Field id="inq-company" label={dict.pages.contact.fields.company} name="company" />
        <Field id="inq-position" label={dict.pages.contact.fields.position} name="position" />
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        <Field id="inq-name" label={dict.pages.contact.fields.name} name="name" required />
        <Field
          id="inq-phone"
          label={dict.pages.contact.fields.phone}
          name="phone"
          type="tel"
        />
      </div>
      <Field
        id="inq-email"
        label={dict.pages.contact.fields.email}
        name="email"
        type="email"
        required
      />
      <div className="grid gap-6 sm:grid-cols-2">
        <Field
          id="inq-date"
          label={dict.pages.contact.fields.date}
          name="date"
          placeholder={dict.pages.contact.fields.datePlaceholder}
        />
        <Field
          id="inq-hours"
          label={dict.pages.contact.fields.hours}
          name="hours"
          type="number"
          min={0}
          step={0.5}
          placeholder={dict.pages.contact.fields.hoursPlaceholder}
        />
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        <Field
          id="inq-location"
          label={dict.pages.contact.fields.location}
          name="location"
          placeholder={dict.pages.contact.fields.locationPlaceholder}
        />
        <Field
          id="inq-field"
          label={dict.pages.contact.fields.field}
          name="field"
          placeholder={dict.pages.contact.fields.fieldPlaceholder}
        />
      </div>
      <Field
        id="inq-details"
        label={dict.pages.contact.fields.details}
        name="details"
        rows={5}
        required
        placeholder={dict.pages.contact.fields.detailsPlaceholder}
      />

      {state && !state.ok ? (
        <p id="form-error" className="text-sm font-medium text-red-600" role="alert">
          {state.message}
        </p>
      ) : null}

      {state?.ok && state.mode === "sent" ? (
        <p className="text-sm font-medium text-accent" role="status">
          {state.message}
        </p>
      ) : null}

      {state?.ok && state.mode === "mailto" ? (
        <div className="rounded-lg border border-border bg-[#fafafa] p-4 text-sm text-muted" role="status">
          <p className="font-medium text-foreground">{state.message}</p>
          <Button href={state.mailto} variant="primary" className="mt-4 w-full sm:w-auto">
            {dict.pages.contact.actions.openMailApp}
          </Button>
        </div>
      ) : null}

      {!(state?.ok && state.mode === "sent") && !(state?.ok && state.mode === "mailto") ? (
        <div className="flex justify-end">
          <Button type="submit" variant="primary" disabled={pending} className="w-full sm:w-auto">
            {pending ? dict.pages.contact.actions.submitting : dict.pages.contact.actions.submit}
          </Button>
        </div>
      ) : null}

    </form>
  );
}
