"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

// A thumb-reachable consultation button on phones. Hidden where it would get in the way.
export function MobileCta() {
  const pathname = usePathname() ?? "/";
  if (pathname.startsWith("/enquire") || pathname.startsWith("/admin")) return null;
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line/80 bg-sand/95 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur-md lg:hidden">
      <Link href="/enquire" className="flex w-full items-center justify-center gap-2 rounded-full bg-teal py-3.5 font-semibold text-white shadow-[0_10px_24px_-12px_rgba(14,107,102,.9)]">
        Book a free consultation <span aria-hidden>→</span>
      </Link>
    </div>
  );
}
