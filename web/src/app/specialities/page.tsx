import type { Metadata } from "next";
import { ButtonLink, Card, Container, Notice, PageHeader } from "@/components/ui";
import { SPECIALTIES } from "@/lib/enquiry";

export const metadata: Metadata = { title: "Medical specialities" };

export default function Page() {
  const list = SPECIALTIES.filter((s) => s !== "Not sure yet");
  return (
    <>
      <PageHeader eyebrow="Specialities" title="Treatment areas we can coordinate" intro="We coordinate journeys for common planned treatments at accredited hospitals. Whether a treatment is right for you is always the hospital doctors' decision." />
      <Container className="py-16">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((s) => (
            <Card key={s}><h2 className="font-semibold">{s}</h2></Card>
          ))}
        </div>
        <div className="mt-8"><Notice>We don&apos;t coordinate emergency care, organ transplants or fertility treatment at this stage. These involve special legal requirements. In an emergency, contact your nearest hospital.</Notice></div>
        <div className="mt-10"><ButtonLink href="/enquire">Start an enquiry</ButtonLink></div>
      </Container>
    </>
  );
}
