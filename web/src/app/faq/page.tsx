import type { Metadata } from "next";
import { Container, PageHeader, ConsultBand } from "@/components/ui";

export const metadata: Metadata = { title: "FAQ" };

const faqs = [
  ["Do you recommend hospitals or doctors?", "We share accredited hospitals that offer your treatment area, based on public information with sources. We don't rank hospitals by quality or recommend doctors. You choose, ideally with your own doctor."],
  ["Do hospitals pay you?", "No. We take no commissions or referral fees from hospitals. You pay us only for the services you choose, quoted in writing first."],
  ["Can you tell me what treatment I need?", "No. Only qualified doctors can. Hospitals review your reports and give their own medical opinion and estimate."],
  ["Should I send you my medical reports?", "Not through this website. With your written consent, reports go directly to the hospitals you choose, or we forward them through a secure channel."],
  ["How much do your services cost?", "It depends on what you need: a pickup and stay for a week costs very differently from full-time bystander support for a month. After your free consultation we send a written quote for only the services you choose."],
  ["Can someone stay with the patient at the hospital?", "Yes. Our bystander (companion) service provides a trained companion by day, night or full-time, so the family can rest."],
  ["Do you pick up from the airport or the port?", "Yes. We meet you at Kochi or Thiruvananthapuram airport, or Kochi port, and take you to your stay or the hospital."],
  ["How much will treatment cost?", "Only hospitals can tell you, after reviewing your case. We collect their written estimates for you. We don't publish prices or savings claims."],
  ["What if something goes wrong medically?", "Contact the hospital or call 112 in an emergency. Clinical care and follow-up are the hospital's responsibility. We help with communication and logistics."],
  ["Is CareShore open now?", "We're preparing a small pilot. You can enquire, and we'll be honest about what we can do today."],
];

export default function Page() {
  return (
    <>
      <PageHeader eyebrow="FAQ" title="Questions families ask us" />
      <Container className="max-w-3xl space-y-4 py-16">
        {faqs.map(([q, a]) => (
          <details key={q} className="group rounded-xl border border-line bg-white p-5">
            <summary className="cursor-pointer font-semibold marker:text-teal">{q}</summary>
            <p className="mt-3 text-muted">{a}</p>
          </details>
        ))}
      </Container>
      <ConsultBand />
    </>
  );
}
