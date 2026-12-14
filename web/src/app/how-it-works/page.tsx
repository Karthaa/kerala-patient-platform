import type { Metadata } from "next";
import { ButtonLink, Container, PageHeader } from "@/components/ui";

export const metadata: Metadata = { title: "How it works" };

const stages = [
  ["Enquiry", "You send a short, non-medical enquiry. You get an enquiry number straight away."],
  ["First conversation (free)", "A coordinator contacts you within 24 hours on WhatsApp, email or phone. We explain what we can and can't do, and our fees."],
  ["Hospital shortlist", "We share accredited hospitals that offer your treatment area, based on public, sourced information. We don't rank them by quality."],
  ["Hospital estimates (paid)", "With your written consent, you send your reports to the hospitals you choose, or we forward them securely. The hospitals' doctors review your case."],
  ["Your decision", "We put each hospital's own estimate side by side, unedited. You decide, ideally with your own doctor."],
  ["Travel and stay", "We point you to the official e-Medical visa portal (the hospital provides the letter), then book your stay at cost and arrange pickup, SIM and transport."],
  ["During treatment", "Daily check-ins, liaison with the hospital's international desk and interpreters, and help for your family."],
  ["Going home", "Discharge logistics and help booking follow-up teleconsultations with your treating hospital."],
];

export default function Page() {
  return (
    <>
      <PageHeader eyebrow="How it works" title="One coordinator, from first message to follow-up" intro="Doctors make every medical decision. We organise everything around them." />
      <Container className="py-16">
        <ol className="relative space-y-8 border-l border-line pl-8">
          {stages.map(([t, d], i) => (
            <li key={t}>
              <span className="absolute -left-3 flex h-6 w-6 items-center justify-center rounded-full bg-teal text-xs text-white">{i + 1}</span>
              <h2 className="font-semibold">{t}</h2>
              <p className="mt-1 max-w-2xl text-muted">{d}</p>
            </li>
          ))}
        </ol>
        <div className="mt-12"><ButtonLink href="/enquire">Start a free enquiry</ButtonLink></div>
      </Container>
    </>
  );
}
