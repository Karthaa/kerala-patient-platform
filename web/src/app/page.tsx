import Link from "next/link";
import { ButtonLink, Card, Container } from "@/components/ui";

const steps = [
  ["Tell us your plans", "Your condition in a few words, what you're planning and the help you need. No medical files."],
  ["Free one-on-one consultation", "A real coordinator meets you by video or phone, in your language, and explains how we'd handle your journey."],
  ["Hospitals give their own opinions", "With your consent, accredited Kerala hospitals review your case and send their own estimates. We show them side by side, unedited."],
  ["We handle everything else", "Dates fixed, airport or seaport pickup, stay, meals, a bystander, local transport and daily check-ins, until you're home and your follow-up is booked."],
];

const promises = [
  ["We take no money from hospitals", "You pay us only for the services you choose. That's how we stay on your side when comparing hospitals."],
  ["We never give medical advice", "Diagnosis and treatment decisions belong to doctors. We organise the journey around them."],
  ["Every cost in writing", "Hospital estimates come from hospitals. You get our written quote before you commit to anything."],
];

export default function Home() {
  return (
    <>
      <section className="relative overflow-hidden bg-teal text-white">
        <Container className="grid gap-10 py-20 sm:py-28 lg:grid-cols-[1.4fr_1fr] lg:items-center">
          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-white/70">For international patients and families</p>
            <h1 className="font-serif text-4xl leading-tight sm:text-6xl">Your shore of care in Kerala.</h1>
            <p className="mt-6 max-w-xl text-lg text-white/85">
              Coming to Kerala for treatment means a lot more than a hospital visit. CareShore is an independent coordinator that compares accredited hospitals honestly and takes care of your stay, travel and language, so your family can focus on getting well.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/enquire" className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-teal hover:bg-lagoon">Request a free consultation</Link>
              <Link href="/how-it-works" className="rounded-full border border-white/60 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10">See how it works</Link>
            </div>
          </div>
          <Card className="border-white/20 bg-white/10 text-white">
            <p className="font-serif text-xl">What happens after you enquire</p>
            <ol className="mt-4 space-y-3 text-sm text-white/85">
              <li>1. You get a reference number instantly.</li>
              <li>2. Free one-on-one consultation, within 24 hours.</li>
              <li>3. A written plan and quote. You decide.</li>
              <li>4. We fix your dates and arrange everything.</li>
            </ol>
          </Card>
        </Container>
        <svg aria-hidden className="absolute -bottom-px left-0 w-full text-sand" viewBox="0 0 1440 60" preserveAspectRatio="none"><path fill="currentColor" d="M0 40 C 240 10, 480 60, 720 35 S 1200 10, 1440 40 L1440 60 L0 60 Z" /></svg>
      </section>

      <Container className="py-20">
        <h2 className="font-serif text-3xl">The hard part of medical travel isn&apos;t the hospital</h2>
        <p className="mt-4 max-w-3xl text-lg text-muted">
          Families tell researchers the same things: where to stay for weeks, how to get around, how to talk to staff, what happens after you fly home. In one study of Maldivian medical travellers, typical spending outside the hospital was several times the hospital bill. That&apos;s the part we take care of.
        </p>
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {steps.map(([t, d], i) => (
            <Card key={t}>
              <p className="font-serif text-3xl text-laterite">{i + 1}</p>
              <h3 className="mt-3 font-semibold">{t}</h3>
              <p className="mt-2 text-sm text-muted">{d}</p>
            </Card>
          ))}
        </div>
      </Container>

      <section className="bg-white py-20">
        <Container>
          <h2 className="font-serif text-3xl">Three promises</h2>
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {promises.map(([t, d]) => (
              <div key={t} className="border-l-2 border-teal pl-5">
                <h3 className="font-semibold">{t}</h3>
                <p className="mt-2 text-sm text-muted">{d}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <Container className="py-20">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <h2 className="font-serif text-3xl">Who we help</h2>
            <p className="mt-4 text-muted">
              We focus on families from the Maldives and the Gulf, who are just a short direct flight from Kochi and Thiruvananthapuram. We support you in English, and we&apos;re building Arabic and Dhivehi support.
            </p>
            <div className="mt-6 flex gap-3">
              <ButtonLink href="/services">Our services</ButtonLink>
              <ButtonLink href="/hospitals" variant="secondary">Browse hospitals</ButtonLink>
            </div>
          </div>
          <Card>
            <p className="text-sm font-semibold uppercase tracking-widest text-laterite">Honest note</p>
            <p className="mt-3 text-muted">
              CareShore is a new, independent service. We have no partnerships with hospitals. Our directory uses public information only, and shows where every fact came from.
            </p>
          </Card>
        </div>
      </Container>
    </>
  );
}
