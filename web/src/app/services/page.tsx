import type { Metadata } from "next";
import { ButtonLink, Card, Container, Notice, PageHeader } from "@/components/ui";

export const metadata: Metadata = { title: "Services & fees" };

const tiers = [
  { name: "Free enquiry", price: "Free", items: ["Reply within 24 hours", "Explanation of your options", "List of accredited hospitals for your treatment area", "Official visa guidance"] },
  { name: "Hospital Coordination", price: "US$79", items: ["Everything in Free", "Estimates requested from 2–3 hospitals you choose", "Side-by-side view of the hospitals' own documents", "Appointment scheduling"] },
  { name: "Full Journey", price: "US$299", featured: true, items: ["Everything in Coordination", "Accommodation search and booking at cost", "Airport pickup, local SIM and transport", "Daily WhatsApp check-ins", "Interpreter liaison and discharge logistics", "30-day follow-up appointment coordination"] },
];

export default function Page() {
  return (
    <>
      <PageHeader eyebrow="Services & fees" title="Simple, published fees. Nothing from hospitals." intro="You pay us a fixed fee for coordination. Hospital bills are paid directly to the hospital. Stays and transport are charged at cost, and any vendor commission is shown in writing." />
      <Container className="py-16">
        <div className="grid gap-6 lg:grid-cols-3">
          {tiers.map((t) => (
            <Card key={t.name} className={t.featured ? "border-teal ring-2 ring-teal" : ""}>
              {t.featured && <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-laterite">Most complete</p>}
              <h2 className="font-serif text-2xl">{t.name}</h2>
              <p className="mt-2 text-3xl font-semibold text-teal">{t.price}</p>
              <ul className="mt-5 space-y-2 text-sm text-muted">
                {t.items.map((i) => <li key={i}>✓ {i}</li>)}
              </ul>
            </Card>
          ))}
        </div>
        <Card className="mt-6">
          <h2 className="font-semibold">Family long-stay add-on: US$39 per week</h2>
          <p className="mt-2 text-sm text-muted">For stays over two weeks: apartment search, groceries and halal food guidance, and help with local admin.</p>
        </Card>
        <div className="mt-8"><Notice>These are launch prices for our pilot and may change. We will never charge you anything without a written quote first.</Notice></div>
        <div className="mt-10"><ButtonLink href="/enquire">Ask us anything, free</ButtonLink></div>
      </Container>
    </>
  );
}
