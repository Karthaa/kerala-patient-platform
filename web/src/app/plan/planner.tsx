"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { SERVICES } from "@/lib/enquiry";
import { STAY_LABEL, treatments } from "@/lib/treatments";
import { IconCheck, IconArrow } from "@/components/icons";

const COUNTRIES = ["Maldives", "Oman", "United Arab Emirates", "Saudi Arabia", "Qatar", "Kuwait", "Bahrain", "Other"] as const;
const PARTY = [
  { id: "alone", label: "Patient only" },
  { id: "one", label: "Patient + 1" },
  { id: "family", label: "Family (3 or more)" },
] as const;
type Party = (typeof PARTY)[number]["id"];

const DEFAULTS: (typeof SERVICES)[number][] = [
  "Hospital shortlist and estimates",
  "Appointment and surgery date booking",
  "Airport or seaport pickup and drop",
  "Accommodation near the hospital",
];

export function JourneyPlanner() {
  const [slug, setSlug] = useState(treatments[0].slug);
  const [country, setCountry] = useState<(typeof COUNTRIES)[number]>("Maldives");
  const [party, setParty] = useState<Party>("one");
  const [wheelchair, setWheelchair] = useState(false);
  const [services, setServices] = useState<Set<string>>(new Set(DEFAULTS));
  const t = treatments.find((x) => x.slug === slug)!;

  const toggle = (s: string) => setServices((prev) => { const n = new Set(prev); if (n.has(s)) n.delete(s); else n.add(s); return n; });
  const has = (s: (typeof SERVICES)[number]) => services.has(s);
  const gulf = country !== "Maldives" && country !== "Other";
  const language = country === "Maldives" ? "Dhivehi" : gulf ? "Arabic" : "your language";

  const phases = useMemo(() => {
    const before = [
      "Free one-on-one consultation call with your coordinator",
      has("Hospital shortlist and estimates") ? "We shortlist suitable accredited hospitals. With your consent, they review your reports and send their own opinion and estimate" : "You tell us which hospital you've chosen, and we contact its international desk",
      has("Appointment and surgery date booking") ? "Consultation and procedure dates fixed with the hospital, around your travel" : "You confirm dates with the hospital, and we plan around them",
      has("Visa and travel guidance") ? `Step-by-step help with your visa: India's e-Medical visa for the patient${party !== "alone" ? " and e-Medical Attendant visa for companions" : ""}, on the official portal only` : "Check visa rules for your passport on India's official visa portal",
    ];
    const arrival = [
      has("Airport or seaport pickup and drop") ? `Met at the airport${country === "Maldives" ? " or Kochi port" : ""}${wheelchair ? " in a wheelchair-friendly vehicle" : ""} and taken to your stay` : "You travel to your hotel yourself; we share directions in advance",
      has("Accommodation near the hospital") ? (party === "family" ? "Serviced apartment near the hospital with space for the family" : t.stay === "long" ? "Long-stay apartment near the hospital" : "Comfortable hotel a short ride from the hospital") : "You arrange your own stay; we can suggest options",
      has("Local SIM and money exchange help") ? "Local SIM and money exchange sorted on day one" : null,
    ];
    const during = [
      "One coordinator checks in with you every day",
      has("Bystander (companion) support") ? "A trained bystander stays with the patient in hospital when family can't (non-medical support)" : null,
      has("Food and meals (incl. halal / special diets)") ? `Meals arranged: ${gulf || country === "Maldives" ? "halal, " : ""}home-style, and the diet your hospital advises` : null,
      has("Interpreter liaison") ? `Interpreter help in ${language} alongside the hospital's own team` : null,
      has("Local transport during stay") ? "Driver for hospital visits, pharmacy runs and errands" : null,
    ];
    const after = [
      has("Recovery stay and follow-up care") ? "Recovery stay after discharge, then follow-up consultations booked online with your treating team" : "Discharge summary collected and copies kept for you",
      "Return travel planned once your doctor confirms you're fit to fly",
    ];
    const clean = (a: (string | null)[]) => a.filter(Boolean) as string[];
    return [
      { title: "Before you travel", items: clean(before) },
      { title: "When you arrive", items: clean(arrival) },
      { title: "During treatment", items: clean(during) },
      { title: "Going home", items: clean(after) },
    ];
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slug, country, party, wheelchair, services]);

  const href = `/enquire?${new URLSearchParams({ specialty: t.specialty, country: country === "Other" ? "" : country, services: [...services].join("|") }).toString()}`;
  const chip = (active: boolean) => `rounded-full border px-4 py-2 text-sm transition-colors ${active ? "border-teal bg-teal text-white" : "border-line bg-white text-ink hover:border-teal"}`;

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_1.15fr]">
      <div className="space-y-8 rounded-3xl border border-line/80 bg-white p-6 sm:p-8">
        <fieldset>
          <legend className="text-sm font-semibold">1. What treatment are you considering?</legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {treatments.map((x) => (
              <button key={x.slug} type="button" onClick={() => setSlug(x.slug)} aria-pressed={slug === x.slug} className={chip(slug === x.slug)}>{x.specialty.replace(/ \(.*\)/, "")}</button>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend className="text-sm font-semibold">2. Where are you travelling from?</legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {COUNTRIES.map((c) => (
              <button key={c} type="button" onClick={() => setCountry(c)} aria-pressed={country === c} className={chip(country === c)}>{c}</button>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend className="text-sm font-semibold">3. Who is travelling?</legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {PARTY.map((p) => (
              <button key={p.id} type="button" onClick={() => setParty(p.id)} aria-pressed={party === p.id} className={chip(party === p.id)}>{p.label}</button>
            ))}
          </div>
          <label className="mt-4 flex items-center gap-3 text-sm">
            <input type="checkbox" checked={wheelchair} onChange={(e) => setWheelchair(e.target.checked)} className="h-4 w-4 accent-teal" />
            The patient needs wheelchair access
          </label>
        </fieldset>
        <fieldset>
          <legend className="text-sm font-semibold">4. Which services would help?</legend>
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            {SERVICES.map((s) => (
              <label key={s} className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3 text-sm transition-colors ${services.has(s) ? "border-teal bg-lagoon" : "border-line"}`}>
                <input type="checkbox" checked={services.has(s)} onChange={() => toggle(s)} className="mt-0.5 h-4 w-4 accent-teal" />
                {s}
              </label>
            ))}
          </div>
        </fieldset>
      </div>

      <div className="lg:sticky lg:top-28 lg:self-start">
        <div className="overflow-hidden rounded-3xl bg-deep text-white shadow-xl" aria-live="polite">
          <div className="border-b border-white/10 p-6 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sun">Your journey plan</p>
            <h2 className="mt-2 font-serif text-2xl">{t.specialty}, from {country === "Other" ? "abroad" : country}</h2>
            <p className="mt-2 text-sm text-white/70">{STAY_LABEL[t.stay]}. {t.goodToKnow}</p>
          </div>
          <ol className="space-y-6 p-6 sm:p-8">
            {phases.map((ph, i) => (
              <li key={ph.title}>
                <p className="flex items-center gap-3 font-semibold"><span className="flex h-7 w-7 items-center justify-center rounded-full bg-sun text-sm text-deep">{i + 1}</span>{ph.title}</p>
                <ul className="mt-3 space-y-2 pl-10 text-sm text-white/80">
                  {ph.items.map((it) => <li key={it} className="flex gap-2"><IconCheck className="mt-0.5 h-4 w-4 shrink-0 text-sun" />{it}</li>)}
                </ul>
              </li>
            ))}
          </ol>
          <div className="border-t border-white/10 p-6 sm:p-8">
            <Link href={href} className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-sun px-6 py-3.5 font-semibold text-deep transition-colors hover:bg-white">
              Send this plan and book my free consultation <IconArrow className="h-4 w-4" />
            </Link>
            <p className="mt-3 text-center text-xs text-white/55">A planning guide only. Hospital doctors decide on all medical matters.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
