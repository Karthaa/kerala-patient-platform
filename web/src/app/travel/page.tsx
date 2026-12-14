import type { Metadata } from "next";
import { Card, Container, Notice, PageHeader, ConsultBand } from "@/components/ui";

export const metadata: Metadata = { title: "Travel & accommodation" };

export default function Page() {
  return (
    <>
      <PageHeader eyebrow="Travel & stay" title="Getting to Kerala, and living well while you're here" intro="Kochi (COK) has direct flights from 13 Gulf cities and Malé. Thiruvananthapuram (TRV) is closest to the Maldives." />
      <Container className="grid gap-6 py-16 md:grid-cols-2">
        <Card>
          <h2 className="font-serif text-2xl">Visas</h2>
          <p className="mt-3 text-sm text-muted">Most international patients use India&apos;s e-Medical visa, and companions use the e-Medical Attendant visa. Apply only on the official Government of India portal, <a className="text-teal underline" href="https://indianvisaonline.gov.in" rel="noopener noreferrer">indianvisaonline.gov.in</a>, between 4 and 120 days before arrival. The e-Medical visa allows triple entry. Your hospital issues the visa letter. We never sell visas or charge visa fees.</p>
        </Card>
        <Card>
          <h2 className="font-serif text-2xl">Accommodation</h2>
          <p className="mt-3 text-sm text-muted">Hotels, serviced apartments or family homes near your hospital, chosen for access, food and comfort. We book at cost and show you any vendor commission in writing.</p>
        </Card>
        <Card>
          <h2 className="font-serif text-2xl">Arrival</h2>
          <p className="mt-3 text-sm text-muted">Airport pickup, a local SIM, and a briefing on the area. If your visa requires it, we help you with FRRO registration steps together with your hospital.</p>
        </Card>
        <Card>
          <h2 className="font-serif text-2xl">Getting around</h2>
          <p className="mt-3 text-sm text-muted">Trusted drivers for hospital visits, with wheelchair-friendly options for older relatives.</p>
        </Card>
        <div className="md:col-span-2"><Notice>Visa rules change. Always check the official portal before you travel. Information on this page was checked on 13 December 2026.</Notice></div>
      </Container>
      <ConsultBand />
    </>
  );
}
