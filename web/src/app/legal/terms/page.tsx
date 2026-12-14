import type { Metadata } from "next";
import { Container, Notice, PageHeader } from "@/components/ui";

export const metadata: Metadata = { title: "Terms & conditions" };

export default function Page() {
  return (
    <>
      <PageHeader eyebrow="Legal" title="Terms & conditions (draft)" />
      <Container className="prose-theeram max-w-3xl py-16">
        <Notice>Draft for legal review. Not yet in force.</Notice>
        <h2>Our role</h2>
        <p>Theeram provides non-clinical coordination services only. We are not a hospital, clinic or medical professional. Treating hospitals are solely responsible for medical advice, treatment, pricing and outcomes.</p>
        <h2>Fees</h2>
        <p>Our fees are fixed and confirmed in writing before payment. Hospital bills are paid directly to hospitals. Third-party services are passed through at cost, and any vendor commission is disclosed.</p>
        <h2>Cancellations</h2>
        <p>Cancellation and refund terms will be confirmed in your written quote.</p>
      </Container>
    </>
  );
}
