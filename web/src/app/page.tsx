import Link from "next/link";
import { Container } from "@/components/ui";
import { hospitals, DISTRICTS } from "@/lib/hospitals";
import { FaqList } from "@/components/faq-list";
import { faqs } from "@/lib/faqs";
import {
  IconArrow, IconBed, IconCalendar, IconCar, IconChat, IconCheck, IconCompanion, IconDocument,
  IconHeart, IconHospital, IconLanguage, IconMeal, IconPerson, IconPlane, IconReceipt, IconShield,
} from "@/components/icons";

const journey = [
  { icon: IconChat, title: "Tell us your plan", text: "Your condition in a few words, what you're hoping for and the help you need. No medical files." },
  { icon: IconPerson, title: "Free one-on-one call", text: "A coordinator meets you by video or phone and explains how we'd organise your journey." },
  { icon: IconHospital, title: "Hospitals give their opinion", text: "With your consent, accredited hospitals review your case and send their own estimates, unedited." },
  { icon: IconCalendar, title: "Dates fixed, quote in writing", text: "Once you choose, we coordinate admission and procedure dates, and send our written quote." },
  { icon: IconPlane, title: "We look after the rest", text: "Pickup, stay, meals, a bystander and transport until you're home and follow-up is booked." },
];

const services = [
  { icon: IconPlane, title: "Airport and seaport pickup" },
  { icon: IconBed, title: "Stay near the hospital" },
  { icon: IconCompanion, title: "Bystander at the bedside" },
  { icon: IconMeal, title: "Halal and special-diet meals" },
  { icon: IconCar, title: "Local transport" },
  { icon: IconLanguage, title: "Arabic, Dhivehi and Hindi help" },
  { icon: IconDocument, title: "e-Medical visa guidance" },
  { icon: IconHeart, title: "Recovery stay and follow-up" },
];

const promises = [
  { icon: IconShield, title: "On your side", text: "We compare hospitals on what matters to you: expertise, waiting time, distance and the hospital's own estimate." },
  { icon: IconHospital, title: "Doctors decide, we organise", text: "We never give medical advice. Diagnosis and treatment belong to the hospital's doctors." },
  { icon: IconReceipt, title: "Every cost in writing", text: "Hospital estimates come from hospitals. Our quote is written and agreed before you pay anything." },
];

const plan = [
  { label: "Consultation call", detail: "Done, in Dhivehi", state: "done" },
  { label: "Estimates from 2 hospitals", detail: "Shared side by side", state: "done" },
  { label: "Admission date", detail: "Confirmed by the hospital", state: "now" },
  { label: "Pickup at Kochi airport", detail: "Wheelchair-friendly car", state: "next" },
  { label: "Apartment near the hospital", detail: "Family of 3, 3 weeks", state: "next" },
  { label: "Night bystander", detail: "During the hospital stay", state: "next" },
] as const;

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-deep text-white">
        <svg aria-hidden className="sun-breathe pointer-events-none absolute -right-40 top-10 h-[560px] w-[560px] opacity-[0.16]" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="22" fill="#e8a33d" />
          <circle cx="50" cy="50" r="34" fill="none" stroke="#e8a33d" strokeWidth=".6" />
          <circle cx="50" cy="50" r="46" fill="none" stroke="#e8a33d" strokeWidth=".4" />
        </svg>
        <Container className="relative grid gap-14 pb-28 pt-16 sm:pt-24 lg:grid-cols-[1.25fr_1fr] lg:items-center">
          <div>
            <p className="rise inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium tracking-wide text-white/80">
              <span className="relative flex h-1.5 w-1.5"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sun opacity-60 motion-reduce:hidden" /><span className="relative h-1.5 w-1.5 rounded-full bg-sun" /></span> For international patients and families
            </p>
            <h1 className="rise rise-1 mt-6 text-balance font-serif text-[2.6rem] leading-[1.05] tracking-tight sm:text-6xl lg:text-[4.2rem]">
              Treatment in Kerala, <span className="italic text-sun">without the worry.</span>
            </h1>
            <p className="rise rise-2 mt-6 max-w-xl text-lg leading-relaxed text-white/80">
              Kerala has excellent hospitals. Everything around the hospital is the hard part. CareShore arranges your pickup, stay, meals, a bystander and translation, with one coordinator from your first call to your flight home.
            </p>
            <div className="rise rise-3 mt-9 flex flex-wrap items-center gap-3">
              <Link href="/enquire" className="group inline-flex items-center gap-2 rounded-full bg-sun px-6 py-3.5 text-[15px] font-semibold text-deep shadow-[0_10px_30px_-10px_rgba(232,163,61,.7)] transition-all hover:-translate-y-0.5 hover:bg-white">
                Book a free consultation <IconArrow className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link href="/plan" className="rounded-full border border-white/25 px-6 py-3.5 text-[15px] font-semibold text-white transition-colors hover:bg-white/10">
                Plan your trip in 1 minute
              </Link>
            </div>
            <ul className="rise rise-4 mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/70">
              <li className="flex items-center gap-2"><IconCheck className="h-4 w-4 text-sun" /> Free first consultation</li>
              <li className="flex items-center gap-2"><IconCheck className="h-4 w-4 text-sun" /> One coordinator, start to finish</li>
              <li className="flex items-center gap-2"><IconCheck className="h-4 w-4 text-sun" /> Written quote before you pay</li>
            </ul>
          </div>

          {/* Example plan card */}
          <div className="rise rise-3 relative"><div className="float">
            <div className="absolute -inset-4 rounded-[2rem] bg-teal/30 blur-2xl" aria-hidden />
            <figure className="relative rounded-3xl bg-white p-6 text-ink shadow-2xl sm:p-7">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-laterite">Example journey plan</p>
                  <p className="mt-1.5 font-serif text-xl">Knee replacement, family from Malé</p>
                </div>
                <span className="shrink-0 whitespace-nowrap rounded-full bg-lagoon px-2.5 py-1 text-xs font-semibold text-teal">CS-2027-0012</span>
              </div>
              <ol className="mt-6 space-y-3.5">
                {plan.map((s) => (
                  <li key={s.label} className="flex items-start gap-3">
                    <span className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${s.state === "done" ? "bg-teal text-white" : s.state === "now" ? "bg-sun text-deep" : "border border-line text-muted"}`}>
                      {s.state === "done" ? <IconCheck className="h-3.5 w-3.5" /> : s.state === "now" ? <span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-deep/50 motion-reduce:hidden" /><span className="relative h-2 w-2 rounded-full bg-deep" /></span> : <span className="h-1.5 w-1.5 rounded-full bg-current" />}
                    </span>
                    <span className="flex-1">
                      <span className="block text-[15px] font-medium">{s.label}</span>
                      <span className="block text-sm text-muted">{s.detail}</span>
                    </span>
                  </li>
                ))}
              </ol>
              <figcaption className="mt-6 border-t border-line pt-4 text-xs text-muted">Illustration of how we track a journey. Not a real patient.</figcaption>
            </figure>
          </div></div>
        </Container>
        <svg aria-hidden className="absolute -bottom-px left-0 w-full text-sand" viewBox="0 0 1440 70" preserveAspectRatio="none">
          <path fill="currentColor" d="M0 45 C 240 15, 480 70, 720 40 S 1200 10, 1440 45 L1440 70 L0 70 Z" />
        </svg>
      </section>

      {/* Where we serve */}
      <Container className="py-10">
        <div className="flex flex-col gap-4 text-sm text-muted md:flex-row md:items-center md:justify-between">
          <p><span className="font-semibold text-ink">Built for families from</span> the Maldives, Oman, the UAE, Saudi Arabia, Qatar, Kuwait and Bahrain.</p>
          <p><span className="font-semibold text-ink">Arriving at</span> Kochi (COK), Thiruvananthapuram (TRV), Kozhikode (CCJ) or Kochi port.</p>
        </div>
      </Container>

      {/* Problem */}
      <Container className="pb-8 pt-10">
        <div className="reveal grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-end">
          <h2 className="text-balance font-serif text-4xl leading-tight tracking-tight sm:text-5xl">The hospital is the easy part.</h2>
          <p className="text-lg leading-relaxed text-muted">
            Families travelling for care worry about where to stay for weeks, how to get around, who sits with the patient at night, and how to talk to staff. In one study of Maldivian medical travellers, typical spending outside the hospital was several times the hospital bill. That is the part CareShore takes off your shoulders.
          </p>
        </div>
      </Container>

      {/* Journey */}
      <Container className="py-16">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-laterite">How it works</p>
        <h2 className="mt-3 font-serif text-3xl tracking-tight sm:text-4xl">Five steps, one coordinator</h2>
        <ol className="mt-12 grid gap-5 md:grid-cols-5">
          {journey.map((s, i) => (
            <li key={s.title} className="reveal lift group relative rounded-2xl border border-line/80 bg-white p-6">
              <div className="flex items-center justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-lagoon text-teal"><s.icon className="h-5 w-5" /></span>
                <span className="font-serif text-3xl text-line transition-colors group-hover:text-sun">{String(i + 1).padStart(2, "0")}</span>
              </div>
              <h3 className="mt-5 font-semibold leading-snug">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{s.text}</p>
            </li>
          ))}
        </ol>
      </Container>

      {/* Services */}
      <section className="bg-white py-20">
        <Container>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-laterite">Services</p>
              <h2 className="mt-3 max-w-xl text-balance font-serif text-3xl tracking-tight sm:text-4xl">Everything outside the operating room</h2>
            </div>
            <Link href="/services" className="inline-flex items-center gap-2 text-sm font-semibold text-teal hover:underline">All services and how pricing works <IconArrow className="h-4 w-4" /></Link>
          </div>
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s) => (
              <li key={s.title} className="reveal lift group flex items-center gap-4 rounded-2xl border border-line/80 bg-sand/60 p-5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-deep text-sun transition-transform duration-300 group-hover:rotate-[-6deg] group-hover:scale-105"><s.icon className="h-5 w-5" /></span>
                <span className="text-[15px] font-medium leading-snug">{s.title}</span>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Planner + treatments teaser */}
      <Container className="pt-20">
        <div className="grid gap-6 md:grid-cols-2">
          <Link href="/plan" className="reveal lift group relative overflow-hidden rounded-3xl bg-deep p-8 text-white sm:p-10">
            <svg aria-hidden className="pointer-events-none absolute -right-10 -top-10 h-48 w-48 opacity-30 transition-transform duration-700 group-hover:scale-125" viewBox="0 0 100 100"><circle cx="50" cy="50" r="30" fill="#e8a33d" /></svg>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sun">Interactive</p>
            <h2 className="mt-3 font-serif text-3xl tracking-tight">Build your journey plan</h2>
            <p className="mt-3 max-w-sm text-white/75">Pick your treatment, country and the help you want, and see every step from visa to flight home.</p>
            <span className="mt-6 inline-flex items-center gap-2 font-semibold text-sun">Start planning <IconArrow className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
          </Link>
          <Link href="/specialities" className="reveal lift group rounded-3xl border border-line/80 bg-white p-8 sm:p-10">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-laterite">9 treatment areas</p>
            <h2 className="mt-3 font-serif text-3xl tracking-tight">Treatments we coordinate</h2>
            <p className="mt-3 max-w-sm text-muted">Joint replacement, heart care, cancer care, eye surgery and more, with what we arrange around each one.</p>
            <span className="mt-6 inline-flex items-center gap-2 font-semibold text-teal">Explore treatments <IconArrow className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
          </Link>
        </div>
      </Container>

      {/* Promises */}
      <Container className="py-20">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-laterite">Our promises</p>
        <h2 className="mt-3 font-serif text-3xl tracking-tight sm:text-4xl">Independent, honest, in writing</h2>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {promises.map((p) => (
            <div key={p.title} className="reveal lift rounded-2xl border border-transparent bg-lagoon p-7">
              <p.icon className="h-7 w-7 text-teal" />
              <h3 className="mt-5 text-lg font-semibold">{p.title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{p.text}</p>
            </div>
          ))}
        </div>
      </Container>

      {/* Hospitals */}
      <Container className="pb-20">
        <div className="reveal grid gap-10 overflow-hidden rounded-3xl border border-line/80 bg-white p-8 sm:p-12 lg:grid-cols-[1.2fr_1fr] lg:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-laterite">Hospital directory</p>
            <h2 className="mt-3 font-serif text-3xl tracking-tight">Kerala hospitals, with sources</h2>
            <p className="mt-4 leading-relaxed text-muted">
              We have mapped {hospitals.length} major hospitals across {DISTRICTS.join(", ")} from public information. Every fact shows where it came from and whether it is verified. We have no partnerships with any hospital, so our comparisons stay honest.
            </p>
            <Link href="/hospitals" className="mt-6 inline-flex items-center gap-2 rounded-full border border-teal px-5 py-2.5 text-sm font-semibold text-teal hover:bg-lagoon">
              Browse the directory <IconArrow className="h-4 w-4" />
            </Link>
          </div>
          <ul className="grid gap-2 text-sm">
            {hospitals.slice(0, 5).map((h) => (
              <li key={h.slug}>
                <Link href={`/hospitals/${h.slug}`} className="group flex items-center justify-between rounded-xl border border-line/80 px-4 py-3 transition-all hover:translate-x-1 hover:border-teal hover:bg-lagoon/40">
                  <span className="font-medium">{h.name}</span>
                  <span className="flex items-center gap-2 text-muted">{h.district} <IconArrow className="h-3.5 w-3.5 opacity-0 transition-opacity group-hover:opacity-100" /></span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Container>

      {/* FAQ */}
      <Container className="pb-24">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr]">
          <div className="reveal">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-laterite">Questions</p>
            <h2 className="mt-3 font-serif text-3xl tracking-tight sm:text-4xl">What families ask first</h2>
            <p className="mt-4 leading-relaxed text-muted">Still unsure? Ask us anything on your free call, or <Link href="/faq" className="font-semibold text-teal underline-offset-4 hover:underline">read all questions</Link>.</p>
          </div>
          <div className="reveal"><FaqList items={faqs.filter((f) => f.home)} /></div>
        </div>
      </Container>

      {/* CTA */}
      <section className="relative overflow-hidden bg-teal text-white">
        <svg aria-hidden className="pointer-events-none absolute -bottom-72 left-1/2 h-[420px] w-[420px] -translate-x-1/2 opacity-25" viewBox="0 0 100 100"><circle cx="50" cy="50" r="30" fill="#e8a33d" /></svg>
        <Container className="relative py-20 text-center">
          <h2 className="reveal mx-auto max-w-2xl text-balance font-serif text-4xl leading-tight tracking-tight sm:text-5xl">Let&apos;s plan your journey together.</h2>
          <p className="mx-auto mt-5 max-w-xl text-lg text-white/80">Tell us what you&apos;re planning. A coordinator will set up a free one-on-one call, usually within 24 hours.</p>
          <Link href="/enquire" className="mt-9 inline-flex items-center gap-2 rounded-full bg-sun px-7 py-4 text-base font-semibold text-deep shadow-[0_10px_30px_-10px_rgba(0,0,0,.4)] transition-all hover:-translate-y-0.5 hover:bg-white">
            Book a free consultation <IconArrow className="h-4 w-4" />
          </Link>
        </Container>
      </section>
    </>
  );
}
