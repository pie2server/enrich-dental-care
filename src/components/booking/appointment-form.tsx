"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { LoaderCircle } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { useForm, type FieldErrors } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { clinic } from "@/config/clinic";
import { treatments } from "@/config/treatments";
import { appointmentSchema, MESSAGE_MAX, NOT_SURE, TIMES, type AppointmentRequest } from "@/schemas/appointment";

type FieldName = Exclude<keyof AppointmentRequest, "website">;

const LABELS: Record<FieldName, string> = {
  name: "Full name",
  phone: "Phone number",
  email: "Email",
  treatment: "Treatment of interest",
  date: "Preferred date",
  time: "Preferred time",
  message: "Message",
};

const selectClass =
  "h-12 w-full cursor-pointer rounded-md border border-input bg-card px-4 text-base focus-visible:border-ring focus-visible:ring-1 focus-visible:ring-ring aria-invalid:border-destructive";

export function AppointmentForm({ minDate, maxDate, treatment = NOT_SURE }: { minDate: string; maxDate: string; treatment?: string }) {
  const [serverError, setServerError] = useState("");
  const [sent, setSent] = useState(false);
  const summary = useRef<HTMLDivElement>(null);
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting, submitCount },
  } = useForm<AppointmentRequest>({
    resolver: zodResolver(appointmentSchema),
    mode: "onSubmit",
    // Errors stay put until the next submit. Clearing them on blur moves the button mid-click.
    reValidateMode: "onSubmit",
    shouldFocusError: false,
    defaultValues: { name: "", phone: "", email: "", treatment, date: "", time: "any", message: "", website: "" },
  });

  useEffect(() => {
    if (submitCount && !isSubmitting) summary.current?.focus();
  }, [submitCount, isSubmitting]);

  async function submit(values: AppointmentRequest) {
    setServerError("");
    try {
      const response = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
        signal: AbortSignal.timeout(30_000),
      });
      if (response.ok) {
        setSent(true);
        return;
      }
      const { error, fields } = (await response.json()) as { error: string; fields?: Partial<Record<FieldName, string[]>> };
      for (const [name, messages] of Object.entries(fields ?? {})) {
        if (messages?.[0]) setError(name as FieldName, { message: messages[0] });
      }
      setServerError(error);
    } catch {
      setServerError(`We could not tell whether your request was sent. Check your connection and try again, or call ${clinic.phone.display}.`);
    }
  }

  if (sent) {
    return (
      <div role="status" tabIndex={-1} ref={(el) => el?.focus()} className="self-start border-t-2 border-primary pt-8 duration-400 ease-out-soft outline-none animate-in fade-in-0 slide-in-from-bottom-3">
        <h2 className="text-4xl">Request sent</h2>
        <p className="lead mt-4 max-w-xl">
          Thank you for contacting {clinic.name}. Our team will get in touch with you to confirm your appointment.
        </p>
        <p className="mt-6">Your appointment is not booked until then.</p>
        <p className="mt-2">
          Need to change something? Call <a href={clinic.phone.href} className="text-link whitespace-nowrap text-primary">{clinic.phone.display}</a>.
        </p>
      </div>
    );
  }

  const invalid = (Object.keys(LABELS) as FieldName[]).filter((name) => errors[name]);
  const showSummary = Boolean(serverError) || (submitCount > 0 && invalid.length > 0);

  return (
    <form noValidate onSubmit={handleSubmit(submit, () => setServerError(""))} className="grid gap-x-6 gap-y-7 sm:grid-cols-2">
      {showSummary && (
        <div ref={summary} role="alert" tabIndex={-1} className="border-l-2 border-destructive bg-card p-5 outline-none sm:col-span-2">
          <p className="font-medium text-destructive">{serverError || "Please check these details"}</p>
          {invalid.length > 0 && (
            <ul className="mt-2">
              {invalid.map((name) => (
                <li key={name}>
                  <a href={`#${name}`} onClick={(e) => { e.preventDefault(); document.getElementById(name)?.focus(); }} className="text-link inline-block py-1">
                    {errors[name]?.message}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}

      <FormField name="name" errors={errors}>
        {(aria) => <Input {...register("name")} {...aria} autoComplete="name" required />}
      </FormField>
      <FormField name="phone" errors={errors} hint="The clinic will call you on this number.">
        {(aria) => <Input {...register("phone")} {...aria} type="tel" autoComplete="tel" required />}
      </FormField>
      <FormField name="email" errors={errors} optional>
        {(aria) => <Input {...register("email")} {...aria} type="email" autoComplete="email" />}
      </FormField>
      <FormField name="treatment" errors={errors}>
        {(aria) => (
          <select {...register("treatment")} {...aria} className={selectClass}>
            <option value={NOT_SURE}>I am not sure yet</option>
            {treatments.map(({ slug, name }) => (
              <option key={slug} value={slug}>{name}</option>
            ))}
          </select>
        )}
      </FormField>
      <FormField name="date" errors={errors}>
        {(aria) => <Input {...register("date")} {...aria} type="date" min={minDate} max={maxDate} required />}
      </FormField>
      <FormField name="time" errors={errors}>
        {(aria) => (
          <select {...register("time")} {...aria} className={selectClass}>
            {Object.entries(TIMES).map(([value, label]) => (
              <option key={value} value={value}>{label}</option>
            ))}
          </select>
        )}
      </FormField>
      <FormField name="message" errors={errors} optional hint="Please leave out medical history. You can share that with the dentist in person." className="sm:col-span-2">
        {(aria) => <Textarea {...register("message")} {...aria} rows={4} maxLength={MESSAGE_MAX} className="min-h-32 py-3" />}
      </FormField>

      <div aria-hidden className="absolute -left-[9999px]">
        <label>
          Leave this field empty
          <input {...register("website")} tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="sm:col-span-2">
        <Button type="submit" aria-disabled={isSubmitting} onClick={(e) => isSubmitting && e.preventDefault()} className="w-full sm:w-auto">
          {isSubmitting && <LoaderCircle aria-hidden className="animate-spin" />}
          {isSubmitting ? "Sending request" : "Send request"}
        </Button>
        <p className="mt-4 text-sm text-muted-foreground">
          We use these details only to contact you about this request. Read the <Link href="/privacy-policy" className="text-link">privacy policy</Link>.
        </p>
      </div>
    </form>
  );
}

type Aria = { id: string; "aria-invalid": boolean; "aria-describedby": string | undefined };

function FormField({ name, errors, hint, optional, className, children }: { name: FieldName; errors: FieldErrors<AppointmentRequest>; hint?: string; optional?: boolean; className?: string; children: (aria: Aria) => ReactNode }) {
  const error = errors[name]?.message;
  const describedBy = [hint && `${name}-hint`, error && `${name}-error`].filter(Boolean).join(" ") || undefined;
  return (
    <Field className={className}>
      <FieldLabel htmlFor={name} className="text-base">
        {LABELS[name]}
        {optional && <span className="font-normal text-muted-foreground"> (optional)</span>}
      </FieldLabel>
      {children({ id: name, "aria-invalid": Boolean(error), "aria-describedby": describedBy })}
      {hint && <FieldDescription id={`${name}-hint`}>{hint}</FieldDescription>}
      {error && <FieldError id={`${name}-error`} role={undefined}>{error}</FieldError>}
    </Field>
  );
}
