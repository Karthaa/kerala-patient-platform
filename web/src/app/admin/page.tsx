import Link from "next/link";
import { Suspense } from "react";
import { connection } from "next/server";
import { STATUS_LABEL, STATUSES, type EnquiryStatus } from "@/lib/enquiry";
import { getRepository } from "@/lib/repository";
import { assertAdminAvailable } from "@/lib/admin-guard";

export default function Page(props: PageProps<"/admin">) {
  return (
    <Suspense fallback={<DashboardSkeleton />}>
      <Dashboard searchParams={props.searchParams} />
    </Suspense>
  );
}

function DashboardSkeleton() {
  return (
    <div aria-busy className="animate-pulse space-y-4">
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">{[0, 1, 2, 3].map((i) => <div key={i} className="h-24 rounded-2xl bg-line/60" />)}</div>
      <div className="h-64 rounded-2xl bg-line/60" />
    </div>
  );
}

async function Dashboard({ searchParams }: { searchParams: PageProps<"/admin">["searchParams"] }) {
  await connection();
  assertAdminAvailable();
  const sp = await searchParams;
  const status = typeof sp.status === "string" && (STATUSES as readonly string[]).includes(sp.status) ? (sp.status as EnquiryStatus) : "all";
  const repo = await getRepository();
  const all = await repo.list();
  const shown = status === "all" ? all : all.filter((e) => e.status === status);
  const count = (s: EnquiryStatus) => all.filter((e) => e.status === s).length;
  const kpis: Array<[string, number]> = [
    ["Total enquiries", all.length],
    ["New", count("new")],
    ["Under review", count("under-review") + count("contacted")],
    ["Coordinating", count("coordinating")],
  ];
  const byCountry = Object.entries(all.reduce<Record<string, number>>((acc, e) => ({ ...acc, [e.country]: (acc[e.country] ?? 0) + 1 }), {})).sort((a, b) => b[1] - a[1]);

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {kpis.map(([label, n]) => (
          <div key={label} className="rounded-2xl border border-line bg-white p-5">
            <p className="text-sm text-muted">{label}</p>
            <p className="mt-1 text-3xl font-semibold text-teal">{n}</p>
          </div>
        ))}
      </div>

      <nav aria-label="Filter by status" className="flex flex-wrap gap-2 text-sm">
        {(["all", ...STATUSES] as const).map((s) => (
          <Link key={s} href={s === "all" ? "/admin" : `/admin?status=${s}`} className={`rounded-full border px-3 py-1 ${status === s ? "border-teal bg-teal text-white" : "border-line bg-white"}`}>
            {s === "all" ? "All" : STATUS_LABEL[s]}
          </Link>
        ))}
      </nav>

      {shown.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-line p-10 text-center text-muted">No enquiries with this status.</div>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-line bg-white">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-line bg-lagoon/50 text-xs uppercase tracking-wider text-muted">
              <tr><th className="p-3">Ref</th><th className="p-3">Received</th><th className="p-3">Country</th><th className="p-3">Area</th><th className="p-3">Language</th><th className="p-3">Status</th></tr>
            </thead>
            <tbody>
              {shown.map((e) => (
                <tr key={e.ref} className="border-b border-line last:border-0">
                  <td className="p-3"><Link href={`/admin/${e.ref}`} className="font-semibold text-teal underline">{e.ref}</Link></td>
                  <td className="p-3">{e.createdAt.slice(0, 10)}</td>
                  <td className="p-3">{e.country}</td>
                  <td className="p-3">{e.specialty}</td>
                  <td className="p-3">{e.language}</td>
                  <td className="p-3">{STATUS_LABEL[e.status]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <section className="rounded-2xl border border-line bg-white p-5">
        <h2 className="font-semibold">Enquiries by country</h2>
        <ul className="mt-3 space-y-2 text-sm">
          {byCountry.map(([c, n]) => (
            <li key={c} className="flex items-center gap-3">
              <span className="w-44">{c}</span>
              <span className="h-2 rounded-full bg-teal" style={{ width: `${(n / all.length) * 100}%`, maxWidth: "60%" }} />
              <span className="text-muted">{n}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
