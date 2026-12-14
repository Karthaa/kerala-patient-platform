import type { Metadata } from "next";
import { Container, Notice, PageHeader, ConsultBand } from "@/components/ui";
import { TreatmentExplorer } from "./treatment-explorer";

export const metadata: Metadata = { title: "Treatments", description: "Treatment areas CareShore coordinates in Kerala, and what we arrange around each one." };

export default function Page() {
  return (
    <>
      <PageHeader eyebrow="Treatments" title="What we coordinate, and how we care for you around it" intro="Pick a treatment area to see common procedures and exactly what CareShore arranges outside the hospital. Doctors decide the treatment; we organise everything else." />
      <Container className="py-14">
        <TreatmentExplorer />
        <div className="mt-8"><Notice>We don&apos;t coordinate emergency care, organ transplants or fertility treatment at this stage, because they involve special legal requirements. In an emergency, contact your nearest hospital.</Notice></div>
      </Container>
      <ConsultBand />
    </>
  );
}
