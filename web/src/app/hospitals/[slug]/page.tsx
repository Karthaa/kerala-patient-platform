import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ButtonLink, Card, Container, Notice } from "@/components/ui";
import { getHospital, hospitals, statusLabel } from "@/lib/hospitals";

export function generateStaticParams() {
  return hospitals.map((h) => ({ slug: h.slug }));
}

export async function generateMetadata({ params }: PageProps<"/hospitals/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const h = getHospital(slug);
  return { title: h ? h.name : "Hospital" };
}

export default async function Page({ params }: PageProps<"/hospitals/[slug]">) {
  const { slug } = await params;
  const h = getHospital(slug);
  if (!h) notFound();

  return (
    <Container className="py-14">
      <p className="text-sm font-semibold uppercase tracking-widest text-laterite">{h.district} · {h.area}</p>
      <h1 className="mt-2 font-serif text-4xl">{h.name}</h1>
      {h.website && <p className="mt-2"><a className="text-teal underline" href={h.website} rel="noopener noreferrer">Official website</a></p>}
      <div className="mt-6"><Notice>Publicly listed hospital. CareShore is <strong>not</strong> affiliated with, endorsed by or a partner of {h.name}. Last checked {h.lastChecked}.</Notice></div>

      {h.specialties?.length ? (
        <div className="mt-8">
          <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-laterite">Specialities listed by the hospital</h2>
          <ul className="mt-3 flex flex-wrap gap-2">{h.specialties.map((s) => <li key={s} className="rounded-full border border-line bg-white px-3 py-1.5 text-sm">{s}</li>)}</ul>
        </div>
      ) : null}

      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        <Card>
          <h2 className="font-serif text-2xl">International patient services</h2>
          {h.internationalServices.length ? (
            <>
              <ul className="mt-4 space-y-2 text-sm text-muted">{h.internationalServices.map((s) => <li key={s}>• {s}</li>)}</ul>
              {h.servicesSource && <p className="mt-4 text-xs text-muted">Source: <a className="underline" href={h.servicesSource} rel="noopener noreferrer">{new URL(h.servicesSource).hostname}</a></p>}
            </>
          ) : (
            <p className="mt-4 text-sm text-muted">We haven&apos;t verified this hospital&apos;s international services yet.</p>
          )}
        </Card>
        <Card>
          <h2 className="font-serif text-2xl">Other facts and how verified they are</h2>
          {h.facts.length ? (
            <dl className="mt-4 space-y-4 text-sm">
              {h.facts.map((f) => (
                <div key={f.label + f.value}>
                  <dt className="font-semibold">{f.label}</dt>
                  <dd className="text-muted">{f.value}</dd>
                  <dd className="mt-1 text-xs"><span className="rounded-full bg-lagoon px-2 py-0.5 text-teal">{statusLabel[f.status]}</span>{f.source && <> · <a className="underline" href={f.source} rel="noopener noreferrer">source</a></>}</dd>
                </div>
              ))}
            </dl>
          ) : (
            <p className="mt-4 text-sm text-muted">No further facts verified yet.</p>
          )}
        </Card>
      </div>
      <div className="mt-10 flex flex-wrap gap-3">
        <ButtonLink href="/enquire">Ask us about this hospital</ButtonLink>
        <ButtonLink href="/hospitals" variant="secondary">Back to directory</ButtonLink>
      </div>
    </Container>
  );
}
