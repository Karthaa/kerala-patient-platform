import Link from "next/link";
import type { ReactNode } from "react";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-6xl px-5 sm:px-8 ${className}`}>{children}</div>;
}

export function ButtonLink({ href, children, variant = "primary" }: { href: string; children: ReactNode; variant?: "primary" | "secondary" }) {
  const styles =
    variant === "primary"
      ? "bg-teal text-white hover:bg-teal-dark"
      : "border border-teal text-teal hover:bg-lagoon";
  return (
    <Link href={href} className={`inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold transition-all hover:-translate-y-px ${styles}`}>
      {children}
    </Link>
  );
}

export function PageHeader({ eyebrow, title, intro }: { eyebrow?: string; title: string; intro?: ReactNode }) {
  return (
    <section className="relative overflow-hidden border-b border-line bg-lagoon">
      <svg aria-hidden className="sun-breathe pointer-events-none absolute -right-24 -top-24 h-80 w-80 text-teal/10" viewBox="0 0 100 100"><circle cx="50" cy="50" r="48" fill="none" stroke="currentColor" strokeWidth="1" /><circle cx="50" cy="50" r="34" fill="none" stroke="currentColor" strokeWidth="1" /><circle cx="50" cy="50" r="20" fill="currentColor" /></svg>
      <Container className="relative py-14 sm:py-20">
        {eyebrow && <p className="rise mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-laterite">{eyebrow}</p>}
        <h1 className="rise rise-1 max-w-3xl text-balance font-serif text-4xl leading-[1.1] tracking-tight sm:text-[3.4rem]">{title}</h1>
        {intro && <div className="rise rise-2 mt-5 max-w-2xl text-lg leading-relaxed text-muted">{intro}</div>}
      </Container>
    </section>
  );
}

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`rounded-2xl border border-line/80 bg-white p-6 shadow-[0_1px_2px_rgba(16,32,30,0.04)] ${className}`}>{children}</div>;
}

export function Notice({ children }: { children: ReactNode }) {
  return <div className="rounded-xl border border-laterite/30 bg-laterite/5 p-4 text-sm text-ink">{children}</div>;
}

export function ConsultBand({ title = "Ready to talk it through?", text = "Tell us what you're planning. A coordinator will set up a free one-on-one call, usually within 24 hours." }: { title?: string; text?: string }) {
  return (
    <Container className="pb-20">
      <div className="reveal relative overflow-hidden rounded-3xl bg-deep px-8 py-12 text-white sm:px-12">
        <svg aria-hidden className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 opacity-30" viewBox="0 0 100 100"><circle cx="50" cy="50" r="30" fill="#e8a33d" /></svg>
        <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="font-serif text-3xl tracking-tight">{title}</h2>
            <p className="mt-2 max-w-xl text-white/75">{text}</p>
          </div>
          <Link href="/enquire" className="inline-flex shrink-0 items-center justify-center rounded-full bg-sun px-6 py-3.5 font-semibold text-deep transition-all hover:-translate-y-0.5 hover:bg-white">Book a free consultation</Link>
        </div>
      </div>
    </Container>
  );
}
