"use client";

import Link from "next/link";
import { useActionState } from "react";
import { useSearchParams } from "next/navigation";
import { BUDGETS, CONTACT_METHODS, LANGUAGES, MEETING_MODES, PLAN_STAGES, SERVICES, SPECIALTIES } from "@/lib/enquiry";
import { submitEnquiry, type EnquiryFormState } from "./actions";

const input = "mt-1 w-full rounded-xl border border-line bg-white px-4 py-3 aria-[invalid=true]:border-red-600";

function Field({ name, label, hint, errors, children }: { name: string; label: string; hint?: string; errors?: string[]; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={name} className="text-sm font-semibold">{label}</label>
      {hint && <p id={`${name}-hint`} className="text-xs text-muted">{hint}</p>}
      {children}
      {errors?.length ? <p id={`${name}-error`} className="mt-1 text-sm text-red-700">{errors[0]}</p> : null}
    </div>
  );
}

export function EnquiryForm() {
  const [state, action, pending] = useActionState<EnquiryFormState, FormData>(submitEnquiry, { status: "idle" });
  const params = useSearchParams();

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

  // Remount after each failed attempt so dropdowns show the submitted values (React resets forms after an action).
  return (
    <form key={state.status === "error" ? state.attempt : 0} action={action} className="space-y-6" noValidate>
      {state.status === "error" && <p role="alert" className="rounded-xl bg-red-50 p-4 text-sm text-red-800">{state.message}</p>}
      <div className="hidden" aria-hidden><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
      <div className="grid gap-6 sm:grid-cols-2">
        <Field name="name" label="Your name" errors={err.name}>
          <input id="name" name="name" defaultValue={val.name} autoComplete="name" className={input} {...a("name")} />
        </Field>
        <Field name="country" label="Country of residence" errors={err.country}>
          <input id="country" name="country" defaultValue={val.country} autoComplete="country-name" className={input} {...a("country")} />
        </Field>
        <Field name="contactMethod" label="How should we contact you?" errors={err.contactMethod}>
          <select id="contactMethod" name="contactMethod" defaultValue={val.contactMethod ?? "WhatsApp"} className={input} {...a("contactMethod")}>
            {CONTACT_METHODS.map((m) => <option key={m}>{m}</option>)}
          </select>
        </Field>
        <Field name="contactValue" label="Email or phone (with country code)" errors={err.contactValue}>
          <input id="contactValue" name="contactValue" defaultValue={val.contactValue} className={input} {...a("contactValue")} />
        </Field>
        <Field name="specialty" label="Treatment area" errors={err.specialty}>
          <select id="specialty" name="specialty" defaultValue={val.specialty ?? ""} className={input} {...a("specialty")}>
            <option value="" disabled>Choose one</option>
            {SPECIALTIES.map((s) => <option key={s}>{s}</option>)}
          </select>
        </Field>
        <Field name="language" label="Preferred language" errors={err.language}>
          <select id="language" name="language" defaultValue={val.language ?? "English"} className={input} {...a("language")}>
            {LANGUAGES.map((l) => <option key={l}>{l}</option>)}
          </select>
        </Field>
        <Field name="travelWindow" label="When would you like to travel? (optional)" errors={err.travelWindow}>
          <input id="travelWindow" name="travelWindow" defaultValue={val.travelWindow} placeholder="e.g. March 2027" className={input} />
        </Field>
        <Field name="budget" label="Budget range (optional)" errors={err.budget}>
          <select id="budget" name="budget" defaultValue={val.budget ?? "Prefer not to say"} className={input}>
            {BUDGETS.map((b) => <option key={b}>{b}</option>)}
          </select>
        </Field>
      </div>
      <fieldset className="space-y-6 rounded-2xl border border-line bg-white p-6">
        <legend className="px-2 font-serif text-xl">Your treatment plan</legend>
        <Field name="planStage" label="Where are you in your plans?" errors={err.planStage}>
          <select id="planStage" name="planStage" defaultValue={val.planStage ?? ""} className={input} {...a("planStage")}>
            <option value="" disabled>Choose one</option>
            {PLAN_STAGES.map((p) => <option key={p}>{p}</option>)}
          </select>
        </Field>
        <Field name="condition" label="Condition or treatment needed (optional)" hint="A few words only, e.g. 'knee replacement' or 'heart bypass advised'. Please don't upload or paste reports; we'll ask for them securely later, with your consent." errors={err.condition}>
          <input id="condition" name="condition" maxLength={500} defaultValue={val.condition} className={input} {...a("condition")} />
        </Field>
        <Field name="message" label="What are you planning, and how can we help?" hint="For example: who is travelling, how long you expect to stay, what worries you most." errors={err.message}>
          <textarea id="message" name="message" rows={5} defaultValue={val.message} className={input} {...a("message")} />
        </Field>
      </fieldset>
      <fieldset className="rounded-2xl border border-line bg-white p-6">
        <legend className="px-2 font-serif text-xl">Services you may need</legend>
        <p className="text-xs text-muted">Tick any that apply. You can change this later.</p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {SERVICES.map((sv) => (
            <label key={sv} className="flex items-start gap-3 text-sm">
              <input type="checkbox" name="services" value={sv} defaultChecked={(val.services ?? "").split("|").includes(sv)} className="mt-1 h-4 w-4" />
              <span>{sv}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <fieldset className="grid gap-6 rounded-2xl border border-line bg-white p-6 sm:grid-cols-2">
        <legend className="px-2 font-serif text-xl">Your free one-on-one consultation</legend>
        <Field name="meetingMode" label="How would you like to meet?" errors={err.meetingMode}>
          <select id="meetingMode" name="meetingMode" defaultValue={val.meetingMode ?? "Video call"} className={input} {...a("meetingMode")}>
            {MEETING_MODES.map((m) => <option key={m}>{m}</option>)}
          </select>
        </Field>
        <Field name="meetingTime" label="Best days and times for you (optional)" errors={err.meetingTime}>
          <input id="meetingTime" name="meetingTime" maxLength={80} defaultValue={val.meetingTime} placeholder="e.g. weekdays after 6pm Maldives time" className={input} {...a("meetingTime")} />
        </Field>
      </fieldset>
      <div>
        <label className="flex items-start gap-3 text-sm">
          <input type="checkbox" name="consent" value="yes" className="mt-1 h-4 w-4" {...a("consent")} />
          <span>I agree that CareShore may store these details, including any condition I describe, and contact me to arrange a consultation, as described in the <Link href="/legal/privacy" className="text-teal underline">privacy policy</Link>. I understand CareShore does not give medical advice.</span>
        </label>
        {err.consent?.length ? <p id="consent-error" className="mt-1 text-sm text-red-700">{err.consent[0]}</p> : null}
      </div>
      <button type="submit" disabled={pending} className="rounded-full bg-teal px-8 py-3 font-semibold text-white hover:bg-teal-dark disabled:opacity-60">
        {pending ? "Sending…" : "Request my free consultation"}
      </button>
    </form>
  );
}
