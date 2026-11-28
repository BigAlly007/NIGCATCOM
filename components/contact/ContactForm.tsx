"use client";

import { useActionState, useId, useState } from "react";
import { useFormStatus } from "react-dom";
import { useSearchParams } from "next/navigation";
import { submitEnquiry, type EnquiryState } from "@/app/contact/actions";
import { enquiryTopics } from "@/content/contact";

const initial: EnquiryState = { status: "idle" };

/** The template's underline-only form on the dark hero. Labels are visually
 *  hidden; placeholders carry the template's look. */
export function ContactForm() {
  const [state, action] = useActionState(submitEnquiry, initial);
  const params = useSearchParams();
  const preset = enquiryTopics.some((t) => t.value === params.get("topic")) ? params.get("topic")! : "general";
  // A fresh token per form render makes a retried submission idempotent.
  const [token] = useState(() => crypto.randomUUID());
  const id = useId();

  if (state.status === "sent") {
    return (
      <div role="status" className="rounded-card border border-white/20 p-8">
        <p className="text-[1.3rem] text-white">{state.message}</p>
      </div>
    );
  }

  const v = state.values ?? {};
  return (
    <form action={action} noValidate className="space-y-[50px]">
      <input type="hidden" name="token" value={token} />
      {/* Honeypot, hidden from people and screen readers. */}
      <div aria-hidden className="absolute -left-[9999px]">
        <label>
          Website
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <Field id={`${id}-name`} name="name" label="Full name" autoComplete="name" defaultValue={v.name} error={state.errors?.name} />
      <Field id={`${id}-email`} name="email" label="Email address" type="email" autoComplete="email" defaultValue={v.email} error={state.errors?.email} />
      <Field id={`${id}-org`} name="organisation" label="Organisation (optional)" autoComplete="organization" defaultValue={v.organisation} />

      <div>
        <label htmlFor={`${id}-topic`} className="sr-only">
          Topic
        </label>
        <select
          id={`${id}-topic`}
          name="topic"
          defaultValue={v.topic ?? preset}
          aria-invalid={!!state.errors?.topic}
          className="h-[72px] w-full appearance-none border-0 border-b border-rule bg-transparent text-[20px] text-white focus:border-sun focus:outline-none"
        >
          {enquiryTopics.map((t) => (
            <option key={t.value} value={t.value} className="text-ink">
              {t.label}
            </option>
          ))}
        </select>
        {state.errors?.topic && <p className="mt-2 text-[0.95rem] text-sun">{state.errors.topic}</p>}
      </div>

      <div>
        <label htmlFor={`${id}-message`} className="sr-only">
          Message
        </label>
        <textarea
          id={`${id}-message`}
          name="message"
          rows={4}
          placeholder="Write your message"
          defaultValue={v.message}
          aria-invalid={!!state.errors?.message}
          aria-describedby={state.errors?.message ? `${id}-message-err` : undefined}
          className="block min-h-[142px] w-full resize-y border-0 border-b border-rule bg-transparent pt-7 text-[20px] text-white placeholder:text-rule focus:border-sun focus:outline-none"
        />
        {state.errors?.message && (
          <p id={`${id}-message-err`} className="mt-2 text-[0.95rem] text-sun">
            {state.errors.message}
          </p>
        )}
      </div>

      {state.status === "error" && state.message && (
        <p role="alert" className="rounded-card border border-sun/50 p-4 text-rule">
          {state.message}
        </p>
      )}

      <SubmitButton />
    </form>
  );
}

function Field({
  id,
  name,
  label,
  type = "text",
  autoComplete,
  defaultValue,
  error,
}: {
  id: string;
  name: string;
  label: string;
  type?: string;
  autoComplete?: string;
  defaultValue?: string;
  error?: string;
}) {
  return (
    <div>
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        autoComplete={autoComplete}
        placeholder={label}
        defaultValue={defaultValue}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-err` : undefined}
        className="h-[72px] w-full border-0 border-b border-rule bg-transparent text-[20px] text-white placeholder:text-rule focus:border-sun focus:outline-none"
      />
      {error && (
        <p id={`${id}-err`} className="mt-2 text-[0.95rem] text-sun">
          {error}
        </p>
      )}
    </div>
  );
}

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="inline-flex min-h-11 items-center gap-3 border-b-2 border-sun pb-2 text-[1.3rem] font-bold text-white transition-colors hover:text-sun disabled:opacity-60"
    >
      {pending ? "Sending…" : "Send message"}
    </button>
  );
}
