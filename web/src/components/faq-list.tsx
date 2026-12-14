import type { Faq } from "@/lib/faqs";

export function FaqList({ items }: { items: Faq[] }) {
  return (
    <div className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-white">
      {items.map((f) => (
        <details key={f.q} className="group px-6 [&_summary::-webkit-details-marker]:hidden">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 font-semibold transition-colors hover:text-teal">
            {f.q}
            <span aria-hidden className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-lagoon text-teal transition-transform duration-300 group-open:rotate-45">+</span>
          </summary>
          <p className="-mt-1 pb-5 leading-relaxed text-muted">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
