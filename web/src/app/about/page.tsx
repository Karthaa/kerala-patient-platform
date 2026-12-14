import type { Metadata } from "next";
import { Container, PageHeader } from "@/components/ui";

export const metadata: Metadata = { title: "About" };

export default function Page() {
  return (
    <>
      <PageHeader eyebrow="About" title="Why Keravia exists" />
      <Container className="prose-keravia max-w-3xl py-16">
        <p>Keravia joins <em>Kera</em>, the coconut palm that gave Kerala its name, with <em>via</em>, &quot;the way&quot;. It&apos;s your way to care in Kerala: one trusted path from your first question to your flight home.</p>
        <p>Families travelling to Kerala for treatment usually find excellent hospitals, but they are on their own for everything else: where to stay for weeks, how to get around, how to make sense of different estimates, and who to call at 10pm. Agents exist, but many are paid by hospitals, and some patients have been misled by them.</p>
        <h2>What makes us different</h2>
        <ul>
          <li>We take no money from hospitals, so our comparisons stay honest.</li>
          <li>You get a written quote for the services you choose, and every cost is in writing.</li>
          <li>We never give medical advice. Doctors decide; we organise.</li>
        </ul>
        <h2>Our guidelines</h2>
        <ol>
          <li><strong>Doctors decide, we organise.</strong> Diagnosis, treatment plans and dates are set by the hospital&apos;s doctors. We arrange everything around them.</li>
          <li><strong>Consent first.</strong> We share your details with a hospital only after you agree, and only with the hospitals you choose.</li>
          <li><strong>One coordinator, start to finish.</strong> One named person from your first call until you are home.</li>
          <li><strong>Vetted local partners.</strong> Drivers, stays and bystanders are checked before we use them and reviewed after every trip. Bystanders are non-medical companions; nursing care stays with the hospital.</li>
          <li><strong>Emergencies go to the hospital.</strong> In a medical emergency the hospital&apos;s emergency team comes first. We support your family alongside.</li>
        </ol>
        <h2>How we are building Keravia</h2>
        <ol>
          <li><strong>Now:</strong> listening to patients and families, and mapping accredited Kerala hospitals from public information.</li>
          <li><strong>Pilot:</strong> a small number of journeys handled personally, starting with patients from the Maldives and the Gulf.</li>
          <li><strong>Next:</strong> registering the business, written agreements with vetted stay, transport and bystander partners, and a secure patient portal.</li>
        </ol>
        <h2>Where we are</h2>
        <p>Keravia is an early-stage project founded by Sreehari S Kartha in Kerala. It is not yet a registered business, and we have no hospital partnerships. We say so openly because trust is the whole point.</p>
      </Container>
    </>
  );
}
