"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { DISTRICTS, filterHospitals, type Hospital } from "@/lib/hospitals";

export function Directory({ items }: { items: Hospital[] }) {
  const [district, setDistrict] = useState("all");
  const [query, setQuery] = useState("");
  const results = useMemo(() => filterHospitals(items, { district, query }), [items, district, query]);

  return (
    <div>
      <div className="flex flex-col gap-3 sm:flex-row">
        <label className="flex-1">
          <span className="sr-only">Search hospitals</span>
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search by name or area" className="w-full rounded-full border border-line bg-white px-5 py-3" />
        </label>
        <label>
          <span className="sr-only">District</span>
          <select value={district} onChange={(e) => setDistrict(e.target.value)} className="w-full rounded-full border border-line bg-white px-5 py-3">
            <option value="all">All districts</option>
            {DISTRICTS.map((d) => <option key={d} value={d}>{d}</option>)}
          </select>
        </label>
      </div>
      <p className="mt-4 text-sm text-muted" aria-live="polite">{results.length} hospital{results.length === 1 ? "" : "s"}</p>
      {results.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-dashed border-line p-10 text-center text-muted">
          No hospitals match. Try another district or clear your search.
        </div>
      ) : (
        <ul className="mt-6 grid gap-4 md:grid-cols-2">
          {results.map((h) => (
            <li key={h.slug}>
              <Link href={`/hospitals/${h.slug}`} className="block h-full rounded-2xl border border-line bg-white p-6 transition-shadow hover:shadow-md">
                <p className="text-xs font-semibold uppercase tracking-widest text-laterite">{h.district}</p>
                <h2 className="mt-2 font-serif text-xl">{h.name}</h2>
                <p className="text-sm text-muted">{h.area}</p>
                <p className="mt-4 text-sm">
                  {h.internationalServices.length > 0 ? `${h.internationalServices.length} published international patient services` : "International services not yet verified"}
                </p>
                <p className="mt-3 inline-block rounded-full bg-lagoon px-3 py-1 text-xs text-teal">Publicly listed · not a partner</p>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
