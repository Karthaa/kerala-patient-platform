# Product requirements (MVP v0.1)

Date: 14 Dec 2026. Target: responsive website plus an internal enquiry dashboard. **Prototype only: no public deployment and no real patient data until the legal and security gates in `../11-security-and-privacy/` are met.**

## Sitemap
- `/` Home
- `/how-it-works`
- `/services` (tiers and prices)
- `/specialities`
- `/hospitals` (directory) and `/hospitals/[slug]`
- `/travel` (visa guidance and stay)
- `/about`
- `/faq`
- `/enquire` (form) and `/enquire/thanks`
- `/legal/privacy`, `/legal/terms`, `/legal/disclaimer`
- `/admin` (internal dashboard; demo with synthetic data)

## Key user flows
1. **Visitor to enquiry:** Home → How it works → Enquire → Thanks (shows enquiry ID and what happens next).
2. **Visitor to directory:** Hospitals → filter by district/specialty → Hospital detail (public info, sources, "not a partner" notice) → Enquire.
3. **Coordinator:** Admin → enquiry list (filter by status) → enquiry detail → change status, add note, log communication.

## Functional requirements
| ID | Requirement | MVP? |
|---|---|---|
| F1 | Enquiry form with validation; fields as in brief §7; consent checkbox required; no file upload | Yes |
| F2 | Enquiry ID format `TH-YYYY-NNNN` | Yes |
| F3 | Hospital directory from a verified data file, with district and specialty filters | Yes |
| F4 | Each hospital page shows sources, last-checked date and relationship status ("Publicly listed; not a partner") | Yes |
| F5 | Admin: KPIs (total, new, under review, coordinating), list, filters, detail, status changes, notes, communication log, audit trail | Yes (demo data) |
| F6 | RBAC roles: admin, coordinator, viewer | Designed; enforced when the backend is added |
| F7 | Patient portal | Future |
| F8 | AI enquiry summarisation and translation | Future, see architecture |

## Non-functional
Mobile-first, WCAG 2.1 AA basics, Lighthouse ≥90, no third-party trackers, static-first pages, free hosting.
