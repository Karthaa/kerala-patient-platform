# Test report: CareShore consultation-first site (14 Dec 2026)

Tested commit c8e1ec0 plus the fixes in this commit, in a Linux test environment (the founder's PC has no disk space for npm install).

| Check | Result |
|---|---|
| Unit tests (vitest) | 21/21 pass (one test still expected consent v1; updated to v2) |
| Type check (tsc) | Pass |
| Lint (eslint) | Pass |
| Production build (next build) | Pass |
| HTTP smoke test, 14 routes | All 200. No prices shown except the optional budget-range choices on the form. No leftover "Theeram" text. |
| End-to-end (headless Chrome, mobile size) | Empty submit shows 7 field errors. Valid submit with plan stage, condition, services gives ref CS-2026-0007. The ref appears in admin with services and condition. Note, status change and audit log work. Hospital search works. No console errors. |

## Fixes in this commit
- **Form kept losing answers after an error.** React resets a form after a server action, so dropdowns (treatment area, plan stage, meeting mode) went back to their defaults when a patient missed a field. The form now remounts with the submitted values after each failed attempt.
- About page: added "Our guidelines" and "How we are building CareShore".
- Repository test: consent version expectation updated to v2.

All data used was synthetic.
