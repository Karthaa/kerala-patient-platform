import type { Metadata } from "next";
import { Container, PageHeader } from "@/components/ui";

export const metadata: Metadata = { title: "Medical & service disclaimer" };

export default function Page() {
  return (
    <>
      <PageHeader eyebrow="Legal" title="Medical & service disclaimer" />
      <Container className="prose-careshore max-w-3xl py-16">
        <ul>
          <li>CareShore does not diagnose, recommend treatments or surgeries, prescribe medicines, or judge medical suitability.</li>
          <li>Hospital information in our directory comes from public sources, shown with links and dates. Listing a hospital does not mean we partner with it or endorse it.</li>
          <li>We publish no treatment prices, success rates or savings claims. Only hospitals can provide estimates.</li>
          <li>In a medical emergency, contact the nearest hospital or call 112 in India.</li>
        </ul>
      </Container>
    </>
  );
}
