import type { Metadata } from "next";
import { Container, PageHeader } from "@/components/ui";
import { JourneyPlanner } from "./planner";

export const metadata: Metadata = { title: "Plan your journey", description: "Build a personal treatment-journey plan for Kerala in a minute: hospital, visa, pickup, stay, bystander, meals and follow-up." };

export default function Page() {
  return (
    <>
      <PageHeader eyebrow="Journey planner" title="See your whole journey in one minute" intro="Choose your treatment, where you're coming from and the help you want. Your plan updates as you go, and you can send it to us to book a free consultation." />
      <Container className="py-14"><JourneyPlanner /></Container>
    </>
  );
}
