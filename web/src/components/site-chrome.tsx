import Link from "next/link";
import { Container } from "./ui";

const nav = [
  { href: "/how-it-works", label: "How it works" },
  { href: "/services", label: "Services" },
  { href: "/hospitals", label: "Hospitals" },
  { href: "/travel", label: "Travel & stay" },
  { href: "/faq", label: "FAQ" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-sand/90 backdrop-blur">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:rounded focus:bg-white focus:p-2">Skip to content</a>
      <Container className="flex h-16 items-center justify-between gap-6">
        <Link href="/" className="flex items-baseline gap-2" aria-label="CareShore home">
          <span className="font-serif text-2xl text-teal">CareShore</span>
          <span className="hidden text-xs text-muted sm:inline">Your shore of care in Kerala</span>
        </Link>
        <nav aria-label="Main" className="hidden gap-6 text-sm lg:flex">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className="text-ink hover:text-teal">{n.label}</Link>
          ))}
        </nav>
        <Link href="/enquire" className="rounded-full bg-teal px-4 py-2 text-sm font-semibold text-white hover:bg-teal-dark">Free consultation</Link>
      </Container>
      <nav aria-label="Main mobile" className="flex gap-4 overflow-x-auto border-t border-line px-5 py-2 text-sm lg:hidden">
        {nav.map((n) => (
          <Link key={n.href} href={n.href} className="whitespace-nowrap text-ink">{n.label}</Link>
        ))}
      </nav>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-line bg-white">
      <Container className="grid gap-8 py-12 text-sm sm:grid-cols-3">
        <div>
          <p className="font-serif text-xl text-teal">CareShore</p>
          <p className="mt-2 text-muted">Independent, non-clinical coordination for international patients coming to Kerala. We take no money from hospitals.</p>
        </div>
        <div className="flex flex-col gap-2">
          <Link href="/about">About</Link>
          <Link href="/specialities">Specialities</Link>
          <Link href="/hospitals">Hospital directory</Link>
          <Link href="/enquire">Request a consultation</Link>
        </div>
        <div className="flex flex-col gap-2">
          <Link href="/legal/privacy">Privacy policy</Link>
          <Link href="/legal/terms">Terms &amp; conditions</Link>
          <Link href="/legal/disclaimer">Medical &amp; service disclaimer</Link>
        </div>
      </Container>
      <Container className="border-t border-line py-6 text-xs text-muted">
        Prototype for research. Not yet a registered business, and not yet accepting real patient enquiries. We do not provide medical advice, diagnosis or treatment.
      </Container>
    </footer>
  );
}
