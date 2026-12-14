export type Faq = { q: string; a: string; home?: boolean };

export const faqs: Faq[] = [
  { q: "How much do your services cost?", a: "It depends on what you need: a pickup and stay for a week costs very differently from full-time bystander support for a month. After your free consultation we send a written quote for only the services you choose. You pay nothing before you accept it.", home: true },
  { q: "Is the first consultation really free?", a: "Yes. The one-on-one call is free and without obligation. We use it to understand your plan, answer questions and explain how we would help.", home: true },
  { q: "Do you recommend hospitals or doctors?", a: "We share accredited hospitals that offer your treatment area, based on public information with sources. We don't rank hospitals by quality or recommend doctors. You choose, ideally with your own doctor.", home: true },
  { q: "Can someone stay with the patient at the hospital?", a: "Yes. Our bystander (companion) service provides a companion by day, night or full-time, so the family can rest.", home: true },
  { q: "Do you pick up from the airport or the port?", a: "Yes. We meet you at Kochi, Thiruvananthapuram or Kozhikode airport, or Kochi port, and take you to your stay or the hospital.", home: true },
  { q: "Can you tell me what treatment I need?", a: "No. Only qualified doctors can. Hospitals review your reports and give their own medical opinion and estimate." },
  { q: "Should I send you my medical reports?", a: "Not through this website. With your written consent, reports go directly to the hospitals you choose, or we forward them through a secure channel." },
  { q: "How much will treatment cost?", a: "Only hospitals can tell you, after reviewing your case. We collect their written estimates for you. We don't publish prices or savings claims." },
  { q: "What if something goes wrong medically?", a: "Contact the hospital or call 112 in an emergency. Clinical care and follow-up are the hospital's responsibility. We help with communication and logistics." },
  { q: "Is CareShore open now?", a: "Yes. We have just launched and take a small number of families at a time, so each one gets a coordinator's full attention. Send a consultation request or email us and we will be honest about what we can arrange." },
];

export function faqJsonLd(items: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}
