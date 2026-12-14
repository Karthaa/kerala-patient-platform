# Technical architecture (v0.1)

## Decisions
| ID | Decision | Why |
|---|---|---|
| T1 | Next.js 16 (App Router) + TypeScript + Tailwind CSS 4 | Brief's suggestion, current stable versions (checked on npm 14 Dec 2026), large ecosystem |
| T2 | Phase A (now): public pages are static; enquiry posts to an API route backed by a **swappable repository interface**, using an in-memory store in development | Lets us build and test everything with zero cost and zero real data |
| T3 | Phase B (pilot): Supabase (Postgres + Auth + Row Level Security) in its Mumbai (ap-south-1) region | Free tier, Postgres, RLS for RBAC, India region helps with DPDP data locality. Supabase's free tier pauses inactive projects and has no backups, so it is not acceptable for real health data without the Pro plan. That is the unavoidable paid item before handling real patients. |
| T4 | Hosting: Cloudflare Workers via OpenNext, or Vercel Hobby for the prototype | Both free. Vercel Hobby is non-commercial only, so move to Cloudflare before commercial launch. |
| T5 | Validation with Zod, shared between client and server | One source of truth for form rules |
| T6 | Tests with Vitest (unit: validation, ID generation, repository, directory filters) | Fast and free |
| T7 | No analytics or trackers in the MVP | Privacy and DPDP |

## Data model (Phase B, Postgres)
- `enquiries`: id, public_ref, created_at, name, country, contact_method, contact_value, specialty, message, travel_window, budget_range, language, consent_at, consent_text_version, status, assigned_to
- `enquiry_notes`: id, enquiry_id, author_id, body, created_at
- `communications`: id, enquiry_id, channel, direction, summary, created_at
- `hospitals`: id, slug, name, district, city, website, accreditations jsonb, specialities text[], services text[], sources jsonb, relationship_status, last_checked
- `audit_log`: id, actor_id, action, entity, entity_id, created_at, diff jsonb
- `profiles`: id (auth uid), role ∈ {admin, coordinator, viewer}
- RLS: anonymous users may only INSERT into `enquiries`, through a server function. Coordinators may read and update assigned or new enquiries. Admins may do everything. Viewers may read aggregates only.

## AI (later, only where it saves real time)
- Summarise and translate incoming enquiries (Arabic, Dhivehi, English) for the coordinator, with an internal label "AI summary; check the original".
- Never shown to patients as advice. The system prompt forbids diagnosis or treatment suggestions. No medical documents are sent to any AI.
