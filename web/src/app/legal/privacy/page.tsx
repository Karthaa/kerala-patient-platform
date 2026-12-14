import type { Metadata } from "next";
import { Container, Notice, PageHeader } from "@/components/ui";
import { CONSENT_VERSION } from "@/lib/enquiry";
import { CONTACT_EMAIL, mailto } from "@/lib/contact";

export const metadata: Metadata = { title: "Privacy policy" };

export default function Page() {
  return (
    <>
      <PageHeader eyebrow="Legal" title="Privacy policy (draft)" />
      <Container className="prose-careshore max-w-3xl py-16">
        <Notice>Draft for review by a qualified Indian lawyer under the Digital Personal Data Protection Act, 2023 and Rules, 2025. Version {CONSENT_VERSION}.</Notice>
        <h2>What we collect</h2>
        <p>Only what you type into the consultation request: your name, country, contact details, treatment area, where you are in your plans, an optional short description of your condition, a short message, the services you want, your preferred meeting time and method, travel window, optional budget range and preferred language. A condition description is health information, so we use it only to prepare your consultation and never share it without your written consent. We do not collect medical files through this website.</p>
        <h2>Why</h2>
        <p>To reply to your enquiry and, if you choose our services, to coordinate your journey. We do not sell your data, use advertising trackers, or share your details with hospitals without your explicit consent. To understand which pages help visitors, we use Vercel Web Analytics, which counts visits without cookies and without identifying you.</p>
        <h2>Where it is kept</h2>
        <p>Your request is stored in a secured database run by our provider Supabase, on servers in Tokyo, Japan. Public access to it is blocked, the connection is encrypted, and only CareShore staff can open it with a password-protected login. Our website is hosted by Vercel.</p>
        <h2>How long</h2>
        <p>We delete enquiry data 24 months after your case is closed, or sooner if you ask. We act on deletion requests within 90 days at most.</p>
        <h2>Your rights</h2>
        <p>You can ask to see, correct or delete your data, or withdraw consent, at any time. Email <a href={mailto("Privacy request")}>{CONTACT_EMAIL}</a>.</p>
      </Container>
    </>
  );
}
