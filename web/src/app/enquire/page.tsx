import Link from "next/link";
import { CONTACT_EMAIL, mailto } from "@/lib/contact";
import type { Metadata } from "next";
import { Suspense } from "react";
import { Container, Notice, PageHeader } from "@/components/ui";
import { EnquiryForm } from "./enquiry-form";

export const metadata: Metadata = { title: "Request a consultation" };

export default function Page() {
  return (
    <>
      <PageHeader eyebrow="Free consultation" title="Tell us about your plans" intro="Share what you need, and we will set up a free one-on-one consultation with a coordinator. It takes about three minutes, and we reply within 24 hours." />
      <Container className="grid gap-10 py-14 lg:grid-cols-[2fr_1fr]">
        <Suspense fallback={<div className="h-96 animate-pulse rounded-3xl bg-white" />}>
          <EnquiryForm />
        </Suspense>
        <aside className="space-y-4">
          <Notice><strong>Your privacy:</strong> Only our coordinators can see what you send. Keep the condition description short and leave out reports or ID numbers. See our <Link href="/legal/privacy" className="underline underline-offset-4">privacy policy</Link>.</Notice>
          <div className="rounded-2xl bg-deep p-6 text-sm text-white/80">
            <p className="font-semibold text-white">Prefer email?</p>
            <p className="mt-1">Write to <a href={mailto("Consultation request")} className="font-medium text-sun underline underline-offset-4">{CONTACT_EMAIL}</a> and we&apos;ll set up your free one-on-one call.</p>
          </div>
          <div className="rounded-2xl border border-line bg-white p-6 text-sm text-muted">
            <p className="font-semibold text-ink">What happens next</p>
            <ol className="mt-2 space-y-1">
              <li>1. We reply within 24 hours.</li>
              <li>2. Free one-on-one consultation, at a time that suits you.</li>
              <li>3. Written plan and quote for the services you choose.</li>
              <li>4. We fix hospital dates and arrange your travel and stay.</li>
            </ol>
          </div>
          <div className="rounded-2xl border border-line bg-white p-6 text-sm text-muted">
            <p className="font-semibold text-ink">Please don&apos;t send reports here</p>
            <p className="mt-2">Medical reports, scans or prescriptions go directly to the hospitals you choose, through a secure channel and with your written consent.</p>
          </div>
        </aside>
      </Container>
    </>
  );
}
