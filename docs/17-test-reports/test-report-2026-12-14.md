# Test report: web prototype, 14 Dec 2026

| Check | Result |
|---|---|
| Unit tests (Vitest): validation, enquiry refs, repository audit trail, directory rules (no partnership claims, sources cited) | 17/17 passed |
| TypeScript `tsc --noEmit` | Pass |
| ESLint | Pass, 0 problems |
| Production build (`next build`) | Pass; 27 pages, static except admin (partial prerender) |
| HTTP smoke test of all 17 routes | All return 200; unknown hospital shows the not-found page |
| Security headers | X-Frame-Options DENY, nosniff, Referrer-Policy, Permissions-Policy present; X-Powered-By removed |
| End-to-end (headless Chrome, mobile 390px) | Empty submit shows 6 field errors; valid submit returns ref TH-2026-0006; ref appears in admin; note, status change and audit entry work; directory search works |
| Browser console errors | None |

**Not yet tested:** automated accessibility audit (axe), Lighthouse performance, real authentication (not built: the admin is demo-only), cross-browser testing on Safari and Firefox.
