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
    <Link href={href} className={`inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold transition-colors ${styles}`}>
      {children}
    </Link>
  );
}

export function PageHeader({ eyebrow, title, intro }: { eyebrow?: string; title: string; intro?: ReactNode }) {
  return (
    <section className="border-b border-line bg-lagoon/60">
      <Container className="py-14 sm:py-20">
        {eyebrow && <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-laterite">{eyebrow}</p>}
        <h1 className="max-w-3xl font-serif text-4xl leading-tight sm:text-5xl">{title}</h1>
        {intro && <div className="mt-5 max-w-2xl text-lg text-muted">{intro}</div>}
      </Container>
    </section>
  );
}

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`rounded-2xl border border-line bg-white p-6 ${className}`}>{children}</div>;
}

export function Notice({ children }: { children: ReactNode }) {
  return <div className="rounded-xl border border-laterite/30 bg-laterite/5 p-4 text-sm text-ink">{children}</div>;
}
