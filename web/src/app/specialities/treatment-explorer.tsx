"use client";

import Link from "next/link";
import { useState } from "react";
import { STAY_LABEL, treatments } from "@/lib/treatments";
import { IconArrow, IconCheck } from "@/components/icons";

export function TreatmentExplorer() {
  const [slug, setSlug] = useState(treatments[0].slug);
  const t = treatments.find((x) => x.slug === slug)!;
  return (
    <div className="grid gap-6 lg:grid-cols-[300px_1fr]">
      <div role="tablist" aria-label="Treatment areas" className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0">
        {treatments.map((x) => (
          <button
            key={x.slug} role="tab" aria-selected={slug === x.slug} aria-controls="treatment-panel" onClick={() => setSlug(x.slug)}
            className={`shrink-0 rounded-2xl border px-4 py-3 text-left text-sm transition-colors ${slug === x.slug ? "border-deep bg-deep text-white" : "border-line bg-white hover:border-teal"}`}
          >
            <span className="block font-semibold">{x.specialty}</span>
            <span className={`mt-0.5 hidden text-xs lg:block ${slug === x.slug ? "text-white/70" : "text-muted"}`}>{x.short}</span>
          </button>
        ))}
      </div>
      <section id="treatment-panel" role="tabpanel" className="rounded-3xl border border-line/80 bg-white p-6 sm:p-10">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-serif text-3xl tracking-tight">{t.specialty}</h2>
          <span className="rounded-full bg-lagoon px-3 py-1 text-xs font-semibold text-teal">{STAY_LABEL[t.stay]}</span>
        </div>
        <p className="mt-3 text-lg text-muted">{t.short}</p>
        <div className="mt-8 grid gap-8 md:grid-cols-2">
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-laterite">Common treatments</h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {t.examples.map((e) => <li key={e} className="rounded-full border border-line px-3 py-1.5 text-sm">{e}</li>)}
            </ul>
            <h3 className="mt-8 text-xs font-semibold uppercase tracking-[0.18em] text-laterite">Good to know</h3>
            <p className="mt-3 leading-relaxed text-muted">{t.goodToKnow}</p>
          </div>
          <div className="rounded-2xl bg-lagoon p-6">
            <h3 className="font-semibold">What CareShore arranges</h3>
            <ul className="mt-4 space-y-3 text-sm">
              {t.weArrange.map((w) => <li key={w} className="flex gap-3"><IconCheck className="mt-0.5 h-4 w-4 shrink-0 text-teal" />{w}</li>)}
            </ul>
          </div>
        </div>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link href={`/enquire?specialty=${encodeURIComponent(t.specialty)}`} className="inline-flex items-center gap-2 rounded-full bg-teal px-6 py-3 text-sm font-semibold text-white hover:bg-teal-dark">Book a free consultation <IconArrow className="h-4 w-4" /></Link>
          <Link href="/plan" className="rounded-full border border-teal px-6 py-3 text-sm font-semibold text-teal hover:bg-lagoon">Build my journey plan</Link>
        </div>
        <p className="mt-6 text-xs text-muted">For orientation only. Whether any treatment is right for you is decided by the hospital&apos;s doctors after reviewing your reports.</p>
      </section>
    </div>
  );
}
