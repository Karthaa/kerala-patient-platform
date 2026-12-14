import Link from "next/link";
import { CONTACT_EMAIL, mailto } from "@/lib/contact";
import { Logo } from "./logo";
import { Container } from "./ui";

const nav = [
  { href: "/how-it-works", label: "How it works" },
  { href: "/plan", label: "Plan your trip" },
  { href: "/specialities", label: "Treatments" },
  { href: "/services", label: "Services" },
  { href: "/hospitals", label: "Hospitals" },
  { href: "/about", label: "About" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-line/80 bg-sand/85 backdrop-blur-md">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:rounded focus:bg-white focus:p-2">Skip to content</a>
      <Container className="flex h-[68px] items-center justify-between gap-6">
        <Link href="/" aria-label="CareShore home" className="shrink-0"><Logo /></Link>
        <nav aria-label="Main" className="hidden items-center gap-7 text-[15px] lg:flex">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className="text-ink/80 transition-colors hover:text-teal">{n.label}</Link>
          ))}
        </nav>
        <Link href="/enquire" className="rounded-full bg-teal px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-teal-dark">
          Free consultation
        </Link>
      </Container>
      <nav aria-label="Main mobile" className="flex gap-5 overflow-x-auto border-t border-line/80 px-5 py-2.5 text-sm lg:hidden">
        {nav.map((n) => (
          <Link key={n.href} href={n.href} className="whitespace-nowrap text-ink/80">{n.label}</Link>
        ))}
      </nav>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-deep text-white">
      <Container className="grid gap-10 py-16 text-sm sm:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-2">
          <Logo tone="light" tagline />
          <p className="mt-5 max-w-sm text-white/70">
            Independent, non-clinical coordination for international patients and families coming to Kerala for treatment.
          </p>
          <Link href="/enquire" className="mt-6 inline-flex rounded-full bg-sun px-5 py-2.5 text-sm font-semibold text-deep hover:bg-white">
            Book a free consultation
          </Link>
          <p className="mt-5 text-white/70">Or email us: <a href={mailto()} className="font-medium text-white underline decoration-sun/60 underline-offset-4 hover:decoration-sun">{CONTACT_EMAIL}</a></p>
        </div>
        <div className="flex flex-col gap-2.5">
          <p className="mb-1 text-xs font-semibold uppercase tracking-widest text-white/50">CareShore</p>
          <Link className="text-white/80 hover:text-white" href="/how-it-works">How it works</Link>
          <Link className="text-white/80 hover:text-white" href="/services">Services</Link>
          <Link className="text-white/80 hover:text-white" href="/specialities">Treatments</Link>
          <Link className="text-white/80 hover:text-white" href="/plan">Journey planner</Link>
          <Link className="text-white/80 hover:text-white" href="/hospitals">Hospital directory</Link>
          <Link className="text-white/80 hover:text-white" href="/travel">Travel and stay</Link>
          <Link className="text-white/80 hover:text-white" href="/about">About and guidelines</Link>
        </div>
        <div className="flex flex-col gap-2.5">
          <p className="mb-1 text-xs font-semibold uppercase tracking-widest text-white/50">Legal</p>
          <Link className="text-white/80 hover:text-white" href="/legal/privacy">Privacy policy</Link>
          <Link className="text-white/80 hover:text-white" href="/legal/terms">Terms and conditions</Link>
          <Link className="text-white/80 hover:text-white" href="/legal/disclaimer">Medical and service disclaimer</Link>
          <Link className="text-white/80 hover:text-white" href="/faq">FAQ</Link>
        </div>
      </Container>
      <Container className="border-t border-white/10 py-6 text-xs leading-relaxed text-white/55">
        Prototype. CareShore is not yet a registered business and is not yet accepting real patient enquiries. We do not provide medical advice, diagnosis or treatment. In a medical emergency, contact your local emergency services.
      </Container>
    </footer>
  );
}
