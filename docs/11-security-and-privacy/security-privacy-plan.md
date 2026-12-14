# Security and privacy plan (v0.1)

## Gates before any real patient data
1. Privacy notice and consent text reviewed by an Indian lawyer (DPDP Act 2023 and Rules 2025).
2. Backend on a plan with backups and an India region; RLS policies tested.
3. Admin protected by authentication with MFA. Roles enforced server-side.
4. A data retention rule: enquiries deleted 24 months after closure, or within 90 days of an erasure request.
5. A breach procedure: contain, assess, inform affected people without delay and the Data Protection Board as the Rules require, then log it.
6. No medical file uploads through the website. Documents go directly from patient to hospital by email, with consent.

## Built into the prototype now
- Minimal fields, consent required, consent text versioned.
- Server-side validation and length limits. No HTML rendering of user input.
- Security headers (CSP, X-Frame-Options, Referrer-Policy).
- No third-party scripts or trackers.
- Admin shows a "DEMO DATA" banner, and the in-memory store refuses to run in production unless explicitly enabled.
- Secrets only via environment variables; `.env*` is git-ignored.
