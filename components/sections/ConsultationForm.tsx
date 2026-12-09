"use client";

import { useRef, useState } from "react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import { useIsomorphicLayoutEffect } from "@/lib/useIsomorphicLayoutEffect";
import { cn } from "@/lib/utils";

type Fields = {
  name: string;
  business: string;
  email: string;
  phone: string;
  industry: string;
  needs: string;
};

type Errors = Partial<Record<keyof Fields | "form", string>>;

export const NEEDS_MAX = 500;

const empty: Fields = {
  name: "",
  business: "",
  email: "",
  phone: "",
  industry: "",
  needs: "",
};

function validate(f: Fields): Errors {
  const e: Errors = {};
  if (!f.name.trim()) e.name = "Enter your full name";
  if (!f.business.trim()) e.business = "Enter your business name";
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.email.trim()))
    e.email = "Enter an email like you@example.com";
  if (f.phone.replace(/\D/g, "").length < 7)
    e.phone = "Enter a phone number we can reach you on";
  if (!f.industry) e.industry = "Choose the industry closest to yours";
  if (f.needs.trim().length < 10)
    e.needs = "Tell us a little more about what you need (10+ characters)";
  return e;
}

export function ConsultationForm({ industries }: { industries: string[] }) {
  const [fields, setFields] = useState<Fields>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "pending" | "success">("idle");
  const successRef = useRef<HTMLDivElement>(null);

  const set = (key: keyof Fields) => (value: string) =>
    setFields((f) => ({ ...f, [key]: value }));

  useIsomorphicLayoutEffect(() => {
    if (status !== "success") return;
    const el = successRef.current;
    if (!el || prefersReducedMotion()) return;
    gsap.from(el, { y: 20, opacity: 0, duration: 0.6, ease: "power3.out" });
  }, [status]);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const found = validate(fields);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    setStatus("pending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(fields),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("success");
    } catch {
      setStatus("idle");
      setErrors({
        form: "We couldn't send your request. Check your connection and try again.",
      });
    }
  };

  if (status === "success") {
    return (
      <div ref={successRef} role="status" className="flex flex-col gap-4 py-10">
        <h3 className="font-display text-3xl font-medium tracking-[-0.02em]">
          Thanks, {fields.name.trim().split(" ")[0]}. We&apos;ll be in touch.
        </h3>
        <p className="max-w-md text-ink-muted">
          We&apos;ll reach out to set up your consultation at a time that works
          for you. Expect a reply within one business day.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-9">
      <div className="grid gap-9 sm:grid-cols-2">
        <Field
          id="name"
          label="Full name"
          value={fields.name}
          onChange={set("name")}
          error={errors.name}
          autoComplete="name"
        />
        <Field
          id="business"
          label="Business name"
          value={fields.business}
          onChange={set("business")}
          error={errors.business}
          autoComplete="organization"
        />
        <Field
          id="email"
          label="Email address"
          type="email"
          value={fields.email}
          onChange={set("email")}
          error={errors.email}
          autoComplete="email"
        />
        <Field
          id="phone"
          label="Phone number"
          type="tel"
          value={fields.phone}
          onChange={set("phone")}
          error={errors.phone}
          autoComplete="tel"
        />
      </div>

      <SelectField
        id="industry"
        label="Industry"
        value={fields.industry}
        onChange={set("industry")}
        error={errors.industry}
        options={industries}
      />

      <div>
        <Field
          id="needs"
          label="Project needs / tell us more"
          value={fields.needs}
          onChange={(v) => set("needs")(v.slice(0, NEEDS_MAX))}
          error={errors.needs}
          multiline
          maxLength={NEEDS_MAX}
          hint="Share your goals, challenges, or software idea — e.g. improve scheduling, automate follow-ups, manage employees, CRM."
        />
        <p className="mt-2 text-right text-xs tabular-nums text-ink-muted" aria-live="polite">
          {fields.needs.length} / {NEEDS_MAX}
        </p>
      </div>

      {errors.form && (
        <p role="alert" className="text-sm text-red-400">
          {errors.form}
        </p>
      )}

      <div className="flex flex-col gap-5">
        <button
          type="submit"
          disabled={status === "pending"}
          className="group relative inline-flex h-12 items-center justify-center overflow-hidden rounded-full bg-accent px-8 text-xs font-medium uppercase tracking-[0.15em] text-on-accent transition-colors before:absolute before:inset-0 before:origin-bottom before:scale-y-0 before:bg-brand before:transition-transform before:duration-500 before:ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-on-accent hover:before:scale-y-100 disabled:cursor-wait disabled:opacity-60 sm:self-start"
        >
          <span className="relative z-10">
            {status === "pending" ? "Sending…" : "Request my consultation"}
          </span>
        </button>
        <p className="max-w-md text-xs leading-relaxed text-ink-muted">
          Your information is secure and will only be used to schedule and
          discuss your consultation.
        </p>
      </div>
    </form>
  );
}

function baseInput(hasError?: boolean) {
  return cn(
    "peer w-full border-b bg-transparent py-3 text-base outline-none transition-colors placeholder-transparent",
    hasError ? "border-red-400" : "border-ink/20 focus:border-accent-ink",
  );
}

function Field({
  id,
  label,
  value,
  onChange,
  error,
  type = "text",
  multiline,
  autoComplete,
  maxLength,
  hint,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  type?: string;
  multiline?: boolean;
  autoComplete?: string;
  maxLength?: number;
  hint?: string;
}) {
  const describedBy =
    [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(" ") ||
    undefined;
  return (
    <div className="relative">
      {multiline ? (
        <textarea
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={label}
          rows={4}
          maxLength={maxLength}
          required
          aria-invalid={!!error}
          aria-describedby={describedBy}
          className={cn(baseInput(!!error), "resize-y")}
        />
      ) : (
        <input
          id={id}
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={label}
          autoComplete={autoComplete}
          required
          aria-invalid={!!error}
          aria-describedby={describedBy}
          className={baseInput(!!error)}
        />
      )}
      <label
        htmlFor={id}
        className="pointer-events-none absolute left-0 top-3 text-base text-ink-muted transition-all peer-focus:-top-3 peer-focus:text-xs peer-focus:text-accent-ink peer-[:not(:placeholder-shown)]:-top-3 peer-[:not(:placeholder-shown)]:text-xs"
      >
        {label}
      </label>
      {hint && (
        <p id={`${id}-hint`} className="mt-2 text-xs leading-relaxed text-ink-muted">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="mt-2 text-xs text-red-400">
          {error}
        </p>
      )}
    </div>
  );
}

function SelectField({
  id,
  label,
  value,
  onChange,
  error,
  options,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  options: string[];
}) {
  return (
    <div className="relative">
      <label
        htmlFor={id}
        className="mb-2 block text-xs uppercase tracking-[0.15em] text-ink-muted"
      >
        {label}
      </label>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
        className={cn(
          "w-full border-b bg-transparent py-3 text-base outline-none transition-colors [&>option]:bg-surface",
          error ? "border-red-400" : "border-ink/20 focus:border-accent-ink",
        )}
      >
        <option value="">Select your industry</option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
      {error && (
        <p id={`${id}-error`} className="mt-2 text-xs text-red-400">
          {error}
        </p>
      )}
    </div>
  );
}
