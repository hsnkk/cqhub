"use client";

import { useState, type FormEvent } from "react";
import {
  buildContactMessageBody,
  buildMailtoHref,
  readContactFields,
  type ContactResult,
} from "@/lib/contact";
import { useI18n } from "@/components/i18n/I18nProvider";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/lib/site";

export function ContactForm() {
  const [state, setState] = useState<ContactResult | null>(null);
  const [pending, setPending] = useState(false);
  const { dict } = useI18n();

  const web3Key = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY?.trim();

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    const fields = readContactFields(formData);

    if (!fields.name || !fields.email || !fields.details) {
      setState({ ok: false, message: "이름, 이메일, 내용은 필수입니다." });
      return;
    }

    const body = buildContactMessageBody(fields);

    setPending(true);
    setState(null);

    if (web3Key) {
      try {
        const res = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            access_key: web3Key,
            subject: `[CQ HUB 문의] ${fields.name}`,
            from_name: fields.name,
            email: fields.email,
            replyto: fields.email,
            message: body,
          }),
        });
        const raw = await res.text();
        let data: { success?: boolean; message?: string };
        try {
          data = JSON.parse(raw) as { success?: boolean; message?: string };
        } catch {
          const hint =
            raw.length > 0 && raw.length < 180
              ? raw.replace(/\s+/g, " ").trim()
              : `HTTP ${res.status}`;
          setState({
            ok: false,
            message: `전송 응답을 처리하지 못했습니다. (${hint})`,
          });
          setPending(false);
          return;
        }

        if (data.success) {
          setState({
            ok: true,
            mode: "sent",
            message: "문의가 접수되었습니다. 빠르게 연락드리겠습니다.",
          });
          form.reset();
        } else {
          setState({
            ok: false,
            message: data.message ?? "전송에 실패했습니다. 잠시 후 다시 시도해 주세요.",
          });
        }
      } catch {
        setState({
          ok: false,
          message:
            "메일 서버에 연결하지 못했습니다. 잠시 후 다시 시도하거나 이메일로 직접 문의해 주세요.",
        });
      }
      setPending(false);
      return;
    }

    const to = siteConfig.email;
    if (!to) {
      setState({
        ok: false,
        message: "문의 메일 주소가 설정되지 않았습니다. 관리자에게 연락해 주세요.",
      });
      setPending(false);
      return;
    }

    setState({
      ok: true,
      mode: "mailto",
      message:
        "서버 전송이 설정되지 않았습니다. 아래 버튼을 눌러 메일 앱에서 발송을 완료해 주세요.",
      mailto: buildMailtoHref(to, fields.name, body),
    });
    setPending(false);
  }

  return (
    <form
      id="form"
      onSubmit={handleSubmit}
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
