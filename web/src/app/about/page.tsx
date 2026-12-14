import type { Metadata } from "next";
import { Container, PageHeader } from "@/components/ui";

export const metadata: Metadata = { title: "About" };

export default function Page() {
  return (
    <>
      <PageHeader eyebrow="About" title="Why Theeram exists" />
      <Container className="prose-theeram max-w-3xl py-16">
        <p>Theeram (തീരം) means &quot;shore&quot; in Malayalam. It&apos;s where a long journey ends safely.</p>
        <p>Families travelling to Kerala for treatment usually find excellent hospitals, but they are on their own for everything else: where to stay for weeks, how to get around, how to make sense of different estimates, and who to call at 10pm. Agents exist, but many are paid by hospitals, and some patients have been misled by them.</p>
        <h2>What makes us different</h2>
        <ul>
          <li>We take no money from hospitals, so our comparisons stay honest.</li>
          <li>We publish our fees, and every cost is in writing.</li>
          <li>We never give medical advice. Doctors decide; we organise.</li>
        </ul>
        <h2>Where we are</h2>
        <p>Theeram is an early-stage project founded by Sreehari S Kartha in Kerala. It is not yet a registered business, and we have no hospital partnerships. We say so openly because trust is the whole point.</p>
      </Container>
    </>
  );
}
