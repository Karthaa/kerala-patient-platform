import type { Metadata } from "next";
import { ButtonLink, Card, Container, Notice, PageHeader } from "@/components/ui";

export const metadata: Metadata = { title: "Our services" };

const groups: Array<{ title: string; intro: string; services: Array<[string, string]> }> = [
  {
    title: "Before you travel",
    intro: "Planning, hospitals and paperwork, so you arrive with everything confirmed.",
    services: [
      ["Free one-on-one consultation", "A video, WhatsApp or phone meeting with your coordinator. We understand your plans and explain exactly how we would handle your journey."],
      ["Hospital shortlist and estimates", "Accredited Kerala hospitals that treat your condition. With your consent, they review your reports and send their own written estimates, which we show side by side."],
      ["Appointment and surgery date booking", "We work with the hospital's international desk to fix consultation and treatment dates that match your travel."],
      ["Visa and travel guidance", "Step-by-step help with India's official e-Medical and e-Medical Attendant visas. The hospital issues the invitation letter; we never sell visas."],
    ],
  },
  {
    title: "When you arrive",
    intro: "Someone you know is waiting for you, from the moment you land.",
    services: [
      ["Airport or seaport pickup and drop", "Met at Kochi or Thiruvananthapuram airport, or Kochi port, and taken to your stay or straight to the hospital. Wheelchair-friendly vehicles on request."],
      ["Accommodation near the hospital", "Checked hotels, serviced apartments and family stays within easy reach of your hospital, booked for the length you need."],
      ["Food and meals", "Daily meals to your room or hospital bedside, including halal, vegetarian and doctor-advised diets, plus help finding familiar food from home."],
      ["Local SIM and money exchange help", "A working phone number on day one, and help with authorised money exchange."],
    ],
  },
  {
    title: "During treatment",
    intro: "You and your family are never on your own.",
    services: [
      ["Bystander (companion) support", "A trained companion who stays with the patient at the hospital, runs errands, sits in on non-clinical conversations and gives the family a break. Day, night or full-time."],
      ["Local transport", "A driver for hospital visits, pharmacy runs and family outings, booked by the trip or by the day."],
      ["Interpreter liaison", "We arrange the hospital's interpreters for Arabic, Dhivehi and other languages, and help your family with everyday communication."],
      ["Daily check-ins", "Your coordinator checks in every day on WhatsApp and is the single person to call for anything outside medical care."],
    ],
  },
  {
    title: "Recovery and going home",
    intro: "Recovery doesn't stop at discharge.",
    services: [
      ["Recovery stay", "A comfortable place to rest before flying, with meals, transport to review appointments and a companion if needed."],
      ["Discharge and departure", "Help with discharge paperwork, medicine pickup, airport drop and wheelchair assistance at the airport."],
      ["Follow-up care", "We help book follow-up teleconsultations with your treating hospital and coordinate any second visit."],
    ],
  },
];

const steps: Array<[string, string]> = [
  ["Tell us your plans", "Fill in the consultation request: your condition in a few words, what you're planning, and the services you need."],
  ["One-on-one consultation", "We meet you by video or phone, free, and walk you through how we'd handle it."],
  ["Your plan and quote", "You get a written plan and a quote for only the services you choose. No hidden costs."],
  ["Dates fixed", "Once you accept, we confirm hospital dates with the hospital and book your travel, stay and support."],
];

export default function Page() {
  return (
    <>
      <PageHeader
        eyebrow="Our services"
        title="Everything outside the operating theatre, taken care of."
        intro="Pick only what you need. Every journey is different, so we prepare a personal plan and quote after a free one-on-one consultation."
      />
      <Container className="py-16">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {steps.map(([t, d], i) => (
            <Card key={t}>
              <p className="font-serif text-3xl text-laterite">{i + 1}</p>
              <h2 className="mt-2 font-semibold">{t}</h2>
              <p className="mt-2 text-sm text-muted">{d}</p>
            </Card>
          ))}
        </div>

        {groups.map((g) => (
          <section key={g.title} className="mt-16">
            <h2 className="font-serif text-3xl">{g.title}</h2>
            <p className="mt-2 text-muted">{g.intro}</p>
            <div className="mt-6 grid gap-6 md:grid-cols-2">
              {g.services.map(([name, desc]) => (
                <Card key={name}>
                  <h3 className="font-semibold">{name}</h3>
                  <p className="mt-2 text-sm text-muted">{desc}</p>
                </Card>
              ))}
            </div>
          </section>
        ))}

        <Card className="mt-16">
          <h2 className="font-semibold">How pricing works</h2>
          <ul className="mt-3 space-y-2 text-sm text-muted">
            <li>✓ The first consultation is free.</li>
            <li>✓ You get a written quote for the services you choose before paying anything.</li>
            <li>✓ Hospital bills are paid directly to the hospital. We take no commission from hospitals.</li>
          </ul>
        </Card>
        <div className="mt-8"><Notice>We are preparing a small pilot. Not every service is available in every city yet; we will tell you honestly in your consultation.</Notice></div>
        <div className="mt-10"><ButtonLink href="/enquire">Request a free consultation</ButtonLink></div>
      </Container>
    </>
  );
}
