import type { Metadata } from "next";
import { ButtonLink, Container, PageHeader } from "@/components/ui";

export const metadata: Metadata = { title: "How it works" };

const stages = [
  ["Consultation request", "You tell us your condition in a few words, what you're planning and which services you need. You get a reference number straight away."],
  ["Free one-on-one consultation", "Within 24 hours a coordinator fixes a time with you. On a video, WhatsApp or phone call we understand your plans and explain exactly how we would handle them."],
  ["Your written plan and quote", "We send a personal plan covering hospitals, dates, travel, stay and support, with a quote for only the services you choose."],
  ["Hospital shortlist", "We share accredited hospitals that offer your treatment area, based on public, sourced information. We don't rank them by quality."],
  ["Hospital estimates", "With your written consent, you send your reports to the hospitals you choose, or we forward them securely. The hospitals' doctors review your case."],
  ["Your decision and dates fixed", "We put each hospital's own estimate side by side, unedited. You decide, ideally with your own doctor, and we confirm the consultation and surgery dates with the hospital."],
  ["Travel and stay", "We point you to the official e-Medical visa portal (the hospital provides the letter), then arrange airport or seaport pickup, your stay, meals, SIM and transport."],
  ["During treatment", "A bystander (companion) if you want one, daily check-ins, liaison with the hospital's international desk and interpreters, and help for your family."],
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
        <div className="mt-12"><ButtonLink href="/enquire">Request a free consultation</ButtonLink></div>
      </Container>
    </>
  );
}
