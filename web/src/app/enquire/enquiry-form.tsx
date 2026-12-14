"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import { useSearchParams } from "next/navigation";
import { BUDGETS, CONTACT_METHODS, LANGUAGES, MEETING_MODES, PLAN_STAGES, SERVICES, SPECIALTIES } from "@/lib/enquiry";
import { submitEnquiry, type EnquiryFormState } from "./actions";

const input = "mt-1.5 w-full rounded-xl border border-line bg-white px-4 py-3 transition-colors placeholder:text-muted/60 hover:border-teal/40 focus:border-teal focus:outline-none focus:ring-4 focus:ring-teal/10 aria-[invalid=true]:border-red-600";

const CONTACT_PLACEHOLDER: Record<string, string> = { WhatsApp: "+960 7xx xxxx", Email: "you@example.com", "Phone call": "+968 9xxx xxxx" };

function Step({ n, title, children }: { n: number; title: string; children: React.ReactNode }) {
  return (
    <fieldset className="rounded-2xl border border-line bg-white p-6 sm:p-7">
      <legend className="flex items-center gap-3 px-2 font-serif text-xl"><span className="flex h-7 w-7 items-center justify-center rounded-full bg-deep font-sans text-sm font-semibold text-sun">{n}</span>{title}</legend>
      <div className="mt-2 space-y-5">{children}</div>
    </fieldset>
  );
}

function Field({ name, label, hint, errors, optional, children }: { name: string; label: string; hint?: string; errors?: string[]; optional?: boolean; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={name} className="text-sm font-semibold">{label}{optional && <span className="ml-1.5 font-normal text-muted">(optional)</span>}</label>
      {hint && <p id={`${name}-hint`} className="text-xs text-muted">{hint}</p>}
      {children}
      {errors?.length ? <p id={`${name}-error`} className="mt-1 text-sm text-red-700">{errors[0]}</p> : null}
    </div>
  );
}

export function EnquiryForm() {
  const [state, action, pending] = useActionState<EnquiryFormState, FormData>(submitEnquiry, { status: "idle" });
  const params = useSearchParams();
  const [chosenMethod, setMethod] = useState<string | null>(null);

  if (state.status === "success") {
    return (
      <div role="status" className="rounded-2xl border border-teal bg-lagoon p-8">
        <p className="text-sm font-semibold uppercase tracking-widest text-teal">Consultation request received</p>
        <p className="mt-2 font-serif text-3xl">Your reference number is {state.ref}</p>
        <ol className="mt-5 space-y-2 text-muted">
          <li>1. Keep this number for reference.</li>
          <li>2. A coordinator will contact you within 24 hours to fix a time for your free one-on-one consultation.</li>
          <li>3. In that meeting we understand your plan, explain how we would handle it, and agree the services you want.</li>
          <li>4. You get a written plan and quote. Nothing is charged until you accept it.</li>
        </ol>
        <Link href="/how-it-works" className="mt-6 inline-block text-teal underline">Read what happens next</Link>
      </div>
    );
  }

  const err = state.status === "error" ? state.fieldErrors : {};
  // Pre-fill from the journey planner (/plan) on first load; after a failed submit, keep what was typed.
  const val: Record<string, string> =
    state.status === "error"
      ? state.values
      : {
          ...(SPECIALTIES.includes(params.get("specialty") as never) ? { specialty: params.get("specialty")! } : {}),
          ...(params.get("country") ? { country: params.get("country")!.slice(0, 60) } : {}),
          ...(params.get("services") ? { services: params.get("services")!.split("|").filter((x) => SERVICES.includes(x as never)).join("|") } : {}),
        };
  const a = (n: string) => ({ "aria-invalid": err[n] ? true : undefined, "aria-describedby": err[n] ? `${n}-error` : undefined });

  const method = chosenMethod ?? val.contactMethod ?? "WhatsApp";
  const picked = new Set((val.services ?? "").split("|").filter(Boolean));

  // Remount after each failed attempt so dropdowns show the submitted values (React resets forms after an action).
  return (
    <form key={state.status === "error" ? state.attempt : 0} action={action} className="space-y-6" noValidate>
      {state.status === "error" && <p role="alert" className="rounded-xl bg-red-50 p-4 text-sm text-red-800">{state.message}</p>}
      <div className="hidden" aria-hidden><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
      <p className="text-sm text-muted">Takes about two minutes. Only the first two sections are needed; everything else helps us prepare.</p>

      <Step n={1} title="About you">
        <div className="grid gap-5 sm:grid-cols-2">
          <Field name="name" label="Your name" errors={err.name}>
            <input id="name" name="name" defaultValue={val.name} autoComplete="name" className={input} {...a("name")} />
          </Field>
          <Field name="country" label="Country you live in" errors={err.country}>
            <input id="country" name="country" defaultValue={val.country} autoComplete="country-name" placeholder="e.g. Maldives" className={input} {...a("country")} />
          </Field>
          <Field name="contactMethod" label="Best way to reach you" errors={err.contactMethod}>
            <select id="contactMethod" name="contactMethod" defaultValue={method} onChange={(e) => setMethod(e.target.value)} className={input} {...a("contactMethod")}>
              {CONTACT_METHODS.map((m) => <option key={m}>{m}</option>)}
            </select>
          </Field>
          <Field name="contactValue" label={method === "Email" ? "Your email" : "Your number, with country code"} errors={err.contactValue}>
            <input id="contactValue" name="contactValue" defaultValue={val.contactValue} placeholder={CONTACT_PLACEHOLDER[method]} inputMode={method === "Email" ? "email" : "tel"} autoComplete={method === "Email" ? "email" : "tel"} className={input} {...a("contactValue")} />
          </Field>
        </div>
      </Step>

      <Step n={2} title="Your treatment">
        <div className="grid gap-5 sm:grid-cols-2">
          <Field name="specialty" label="Treatment area" errors={err.specialty}>
            <select id="specialty" name="specialty" defaultValue={val.specialty ?? ""} className={input} {...a("specialty")}>
              <option value="" disabled>Choose one</option>
              {SPECIALTIES.map((s) => <option key={s}>{s}</option>)}
            </select>
          </Field>
          <Field name="planStage" label="Where are you in your plans?" errors={err.planStage}>
            <select id="planStage" name="planStage" defaultValue={val.planStage ?? ""} className={input} {...a("planStage")}>
              <option value="" disabled>Choose one</option>
              {PLAN_STAGES.map((p) => <option key={p}>{p}</option>)}
            </select>
          </Field>
        </div>
        <Field name="condition" label="Condition or treatment needed" optional hint="A few words only, e.g. 'knee replacement'. Please don't paste reports; we ask for them securely later, with your consent." errors={err.condition}>
          <input id="condition" name="condition" maxLength={500} defaultValue={val.condition} className={input} {...a("condition")} />
        </Field>
        <Field name="message" label="Anything else we should know?" optional hint="Who is travelling, how long you expect to stay, what worries you most." errors={err.message}>
          <textarea id="message" name="message" rows={4} defaultValue={val.message} className={input} {...a("message")} />
        </Field>
      </Step>

      <Step n={3} title="Help you may need">
        <p className="text-sm text-muted">Tap any that apply. You can change this later.</p>
        <div className="flex flex-wrap gap-2">
          {SERVICES.map((sv) => (
            <label key={sv} className="cursor-pointer">
              <input type="checkbox" name="services" value={sv} defaultChecked={picked.has(sv)} className="peer sr-only" />
              <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-sand/60 px-3.5 py-2 text-sm transition-colors hover:border-teal/50 peer-checked:border-teal peer-checked:bg-teal peer-checked:text-white peer-focus-visible:ring-4 peer-focus-visible:ring-teal/20">{sv}</span>
            </label>
          ))}
        </div>
      </Step>

      <Step n={4} title="Your free consultation">
        <div className="grid gap-5 sm:grid-cols-2">
          <Field name="meetingMode" label="How would you like to meet?" errors={err.meetingMode}>
            <select id="meetingMode" name="meetingMode" defaultValue={val.meetingMode ?? "Video call"} className={input} {...a("meetingMode")}>
              {MEETING_MODES.map((m) => <option key={m}>{m}</option>)}
            </select>
          </Field>
          <Field name="language" label="Language for the call" errors={err.language}>
            <select id="language" name="language" defaultValue={val.language ?? "English"} className={input} {...a("language")}>
              {LANGUAGES.map((l) => <option key={l}>{l}</option>)}
            </select>
          </Field>
          <Field name="meetingTime" label="Best days and times" optional errors={err.meetingTime}>
            <input id="meetingTime" name="meetingTime" maxLength={80} defaultValue={val.meetingTime} placeholder="e.g. weekdays after 6pm Maldives time" className={input} {...a("meetingTime")} />
          </Field>
          <Field name="travelWindow" label="When would you like to travel?" optional errors={err.travelWindow}>
            <input id="travelWindow" name="travelWindow" defaultValue={val.travelWindow} placeholder="e.g. March 2027" className={input} />
          </Field>
          <Field name="budget" label="Budget range for our services and stay" optional errors={err.budget}>
            <select id="budget" name="budget" defaultValue={val.budget ?? "Prefer not to say"} className={input}>
              {BUDGETS.map((b) => <option key={b}>{b}</option>)}
            </select>
          </Field>
        </div>
      </Step>

      <div className="rounded-2xl bg-lagoon/70 p-5">
        <label className="flex cursor-pointer items-start gap-3 text-sm">
          <input type="checkbox" name="consent" value="yes" className="mt-0.5 h-5 w-5 shrink-0 accent-teal" {...a("consent")} />
          <span>I agree that CareShore may store these details, including any condition I describe, and contact me to arrange a consultation, as described in the <Link href="/legal/privacy" className="text-teal underline">privacy policy</Link>. I understand CareShore does not give medical advice.</span>
        </label>
        {err.consent?.length ? <p id="consent-error" className="mt-2 text-sm text-red-700">{err.consent[0]}</p> : null}
      </div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
        <button type="submit" disabled={pending} className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-teal px-8 py-4 font-semibold text-white shadow-[0_12px_30px_-12px_rgba(14,107,102,.8)] transition-all hover:-translate-y-0.5 hover:bg-teal-dark disabled:translate-y-0 disabled:opacity-60 sm:w-auto">
          {pending ? "Sending…" : <>Request my free consultation <span aria-hidden className="transition-transform group-hover:translate-x-0.5">→</span></>}
        </button>
        <p className="text-center text-xs text-muted sm:text-left">Free and without obligation. We reply within 24 hours.</p>
      </div>
    </form>
  );
}
