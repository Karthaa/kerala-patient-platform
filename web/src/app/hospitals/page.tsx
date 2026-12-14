import type { Metadata } from "next";
import { Container, Notice, PageHeader, ConsultBand } from "@/components/ui";
import { hospitals } from "@/lib/hospitals";
import { Directory } from "./directory";

export const metadata: Metadata = { title: "Hospital directory" };

export default function Page() {
  return (
    <>
      <PageHeader eyebrow="Hospital directory" title="Kerala hospitals that welcome international patients" intro="Independent research from public sources. Each fact shows where it came from and how far we've verified it." />
      <Container className="py-12">
        <div className="mb-8"><Notice>CareShore has <strong>no partnerships</strong> with these hospitals. Listing is not an endorsement or ranking. We are still verifying accreditations on the official NABH and JCI registers.</Notice></div>
        <Directory items={hospitals} />
      </Container>
      <ConsultBand />
    </>
  );
}
