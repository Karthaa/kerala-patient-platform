import Link from "next/link";
import type { Metadata } from "next";
import { Container } from "@/components/ui";
import { databaseConfigured } from "@/lib/repository";

export const metadata: Metadata = { title: "Coordinator dashboard", robots: { index: false, follow: false } };

export default function AdminLayout({ children }: LayoutProps<"/admin">) {
  return (
    <div>
      {databaseConfigured() ? (
        <div className="bg-deep px-5 py-2 text-center text-sm font-semibold text-white">Live database. Patient data is confidential: never share or export it outside CareShore.</div>
      ) : (
        <div className="bg-laterite px-5 py-2 text-center text-sm font-semibold text-white">DEMO DATA: synthetic enquiries only. Not connected to real patients.</div>
      )}
      <Container className="py-10">
        <div className="mb-8 flex items-center justify-between">
          <Link href="/admin" className="font-serif text-2xl text-teal">Coordinator dashboard</Link>
          <div className="flex items-center gap-3">
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- file download from a route handler, not a page */}
            <a href="/admin/export" className="rounded-full border border-teal px-3 py-1 text-xs font-semibold text-teal hover:bg-lagoon">Download backup</a>
            <span className="rounded-full bg-lagoon px-3 py-1 text-xs text-teal">Role: coordinator</span>
          </div>
        </div>
        {children}
      </Container>
    </div>
  );
}
