import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { connection } from "next/server";
import { STATUS_LABEL, STATUSES } from "@/lib/enquiry";
import { getRepository } from "@/lib/repository";
import { assertAdminAvailable } from "@/lib/admin-guard";
import { addNote, logCommunication, updateStatus } from "../actions";

export function generateStaticParams() {
  return [{ ref: "KV-2026-0001" }];
}

export default function Page(props: PageProps<"/admin/[ref]">) {
  return (
    <Suspense fallback={<div aria-busy className="h-96 animate-pulse rounded-2xl bg-line/60" />}>
      <Detail params={props.params} />
    </Suspense>
  );
}

const box = "rounded-2xl border border-line bg-white p-5";
const field = "w-full rounded-xl border border-line px-3 py-2 text-sm";

async function Detail({ params }: { params: PageProps<"/admin/[ref]">["params"] }) {
  await connection();
  assertAdminAvailable();
  const { ref } = await params;
  const e = await (await getRepository()).get(decodeURIComponent(ref));
  if (!e) notFound();

  return (
    <div className="space-y-6">
      <Link href="/admin" className="text-sm text-teal underline">← All enquiries</Link>
      <div className="flex flex-wrap items-baseline justify-between gap-4">
        <h1 className="font-serif text-3xl">{e.ref}{e.synthetic && <span className="ml-3 rounded-full bg-laterite px-2 py-0.5 align-middle text-xs text-white">synthetic</span>}</h1>
        <form action={updateStatus.bind(null, e.ref)} className="flex gap-2">
          <label className="sr-only" htmlFor="status">Status</label>
          <select id="status" name="status" defaultValue={e.status} className={field}>
            {STATUSES.map((s) => <option key={s} value={s}>{STATUS_LABEL[s]}</option>)}
          </select>
          <button className="rounded-full bg-teal px-4 text-sm font-semibold text-white">Update</button>
        </form>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <section className={`${box} lg:col-span-2`}>
          <h2 className="font-semibold">Enquiry</h2>
          <dl className="mt-3 grid gap-3 text-sm sm:grid-cols-2">
            {([
              ["Name", e.name], ["Country", e.country], ["Contact", `${e.contactMethod}: ${e.contactValue}`], ["Language", e.language],
              ["Treatment area", e.specialty], ["Plan stage", e.planStage], ["Condition (patient's words)", e.condition || "—"],
              ["Consultation", `${e.meetingMode}${e.meetingTime ? `, ${e.meetingTime}` : ""}`], ["Services wanted", e.services.length ? e.services.join(", ") : "—"], ["Travel window", e.travelWindow || "—"], ["Budget", e.budget], ["Consent", `${e.consentAt.slice(0, 16).replace("T", " ")} UTC (${e.consentVersion})`],
            ] as const).map(([k, v]) => <div key={k}><dt className="text-muted">{k}</dt><dd>{v}</dd></div>)}
          </dl>
          <p className="mt-4 whitespace-pre-wrap rounded-xl bg-sand p-4 text-sm">{e.message}</p>
        </section>
        <section className={box}>
          <h2 className="font-semibold">Audit history</h2>
          <ol className="mt-3 space-y-2 text-xs text-muted">
            {e.audit.map((a) => <li key={a.id}><span className="text-ink">{a.action}</span><br />{a.actor} · {a.createdAt.slice(0, 16).replace("T", " ")}</li>)}
          </ol>
        </section>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className={box}>
          <h2 className="font-semibold">Internal notes</h2>
          {e.notes.length === 0 ? <p className="mt-3 text-sm text-muted">No notes yet.</p> : (
            <ul className="mt-3 space-y-3 text-sm">{e.notes.map((n) => <li key={n.id} className="rounded-xl bg-sand p-3">{n.body}<p className="mt-1 text-xs text-muted">{n.author} · {n.createdAt.slice(0, 16).replace("T", " ")}</p></li>)}</ul>
          )}
          <form action={addNote.bind(null, e.ref)} className="mt-4 space-y-2">
            <label htmlFor="body" className="sr-only">New note</label>
            <textarea id="body" name="body" rows={3} required maxLength={2000} placeholder="Add a note (never record medical details)" className={field} />
            <button className="rounded-full border border-teal px-4 py-2 text-sm text-teal">Add note</button>
          </form>
        </section>
        <section className={box}>
          <h2 className="font-semibold">Communication log</h2>
          {e.communications.length === 0 ? <p className="mt-3 text-sm text-muted">Nothing logged yet.</p> : (
            <ul className="mt-3 space-y-3 text-sm">{e.communications.map((c) => <li key={c.id} className="rounded-xl bg-sand p-3"><strong>{c.direction === "in" ? "From patient" : "To patient"} · {c.channel}</strong><br />{c.summary}</li>)}</ul>
          )}
          <form action={logCommunication.bind(null, e.ref)} className="mt-4 grid gap-2 sm:grid-cols-2">
            <select name="channel" className={field} aria-label="Channel"><option>WhatsApp</option><option>Email</option><option>Phone call</option></select>
            <select name="direction" className={field} aria-label="Direction"><option value="out">To patient</option><option value="in">From patient</option></select>
            <input name="summary" required maxLength={1000} placeholder="Short summary" className={`${field} sm:col-span-2`} aria-label="Summary" />
            <button className="rounded-full border border-teal px-4 py-2 text-sm text-teal sm:col-span-2">Log communication</button>
          </form>
        </section>
      </div>
    </div>
  );
}
