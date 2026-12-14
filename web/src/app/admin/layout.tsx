import Link from "next/link";
import type { Metadata } from "next";
import { Container } from "@/components/ui";

export const metadata: Metadata = { title: "Coordinator dashboard", robots: { index: false, follow: false } };

export default function AdminLayout({ children }: LayoutProps<"/admin">) {
  return (
    <div>
      <div className="bg-laterite px-5 py-2 text-center text-sm font-semibold text-white">DEMO DATA: synthetic enquiries only. Not connected to real patients.</div>
      <Container className="py-10">
        <div className="mb-8 flex items-center justify-between">
          <Link href="/admin" className="font-serif text-2xl text-teal">Coordinator dashboard</Link>
          <span className="rounded-full bg-lagoon px-3 py-1 text-xs text-teal">Role: coordinator (demo)</span>
        </div>
        {children}
      </Container>
    </div>
  );
}
