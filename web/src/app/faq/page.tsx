import type { Metadata } from "next";
import { Container, PageHeader, ConsultBand } from "@/components/ui";
import { FaqList } from "@/components/faq-list";
import { JsonLd } from "@/components/json-ld";
import { faqJsonLd, faqs } from "@/lib/faqs";

export const metadata: Metadata = { title: "FAQ", description: "Answers to common questions about coordinating treatment, stay and support in Kerala with CareShore." };

export default function Page() {
  return (
    <>
      <JsonLd data={faqJsonLd(faqs)} />
      <PageHeader eyebrow="FAQ" title="Questions families ask us" />
      <Container className="max-w-3xl py-16">
        <FaqList items={faqs} />
      </Container>
      <ConsultBand />
    </>
  );
}
