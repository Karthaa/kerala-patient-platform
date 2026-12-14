"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type Item = { href: string; label: string };

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function NavLinks({ items, mobile = false }: { items: Item[]; mobile?: boolean }) {
  const pathname = usePathname() ?? "/";
  return items.map((n) => {
    const active = isActive(pathname, n.href);
    return mobile ? (
      <Link key={n.href} href={n.href} aria-current={active ? "page" : undefined}
        className={`whitespace-nowrap rounded-full px-3 py-1 transition-colors ${active ? "bg-teal text-white" : "text-ink/80 hover:bg-lagoon"}`}>
        {n.label}
      </Link>
    ) : (
      <Link key={n.href} href={n.href} aria-current={active ? "page" : undefined}
        className={`link-grow pb-0.5 transition-colors hover:text-teal ${active ? "text-teal" : "text-ink/80"}`}>
        {n.label}
      </Link>
    );
  });
}
