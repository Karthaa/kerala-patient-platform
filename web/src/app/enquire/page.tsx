import type { Metadata } from "next";
import { Container, Notice, PageHeader } from "@/components/ui";
import { EnquiryForm } from "./enquiry-form";

export const metadata: Metadata = { title: "Contact & enquiry" };

export default function Page() {
  return (
    <>
      <PageHeader eyebrow="Enquiry" title="Tell us what you need" intro="A free first conversation. It takes about two minutes, and we reply within 24 hours." />
      <Container className="grid gap-10 py-14 lg:grid-cols-[2fr_1fr]">
        <EnquiryForm />
        <aside className="space-y-4">
          <Notice><strong>Prototype:</strong> this form is for testing only and stores enquiries temporarily in memory. Please don&apos;t submit real personal details yet.</Notice>
          <div className="rounded-2xl border border-line bg-white p-6 text-sm text-muted">
            <p className="font-semibold text-ink">What we don&apos;t need</p>
            <p className="mt-2">Medical reports, scans or prescriptions. If you choose our hospital coordination service later, your documents go directly to the hospitals you choose, with your written consent.</p>
          </div>
        </aside>
      </Container>
    </>
  );
}
