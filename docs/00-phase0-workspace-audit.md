# Phase 0: Workspace and environment audit

Audit date: 13 Dec 2026. Auditor: Claude (founding-team role).

| Resource | Finding | Impact |
|---|---|---|
| Shared project folder `/mnt/project-files/` | Was empty. All documentation now lives in `/docs` here. | Persistent across threads. Source of truth for now. |
| GitHub | No GitHub account is linked to this workspace (`list_repos` returned "no GitHub account linked"). No repository attached. | Code cannot be version-controlled on GitHub yet. **Founder action:** connect GitHub and create a private repo before Phase 6 (MVP build). |
| Cloud dev container | Linux, Node 22, Python 3.13, git, gh CLI. Container disk is wiped within 30 days, so nothing important is kept only there. | Enough to build and test a Next.js prototype later. |
| Founder's PC | Windows PC linked to this project, **no folders shared**. Home directory contains a `.supabase` folder (not inspected), which suggests Supabase CLI has been used before. | Not needed for R&D. Could be used later for local runs. |
| Web research | Web search and page fetching work. Some government PDFs and hospital pages are readable; paywalled trade press is partially readable. | Phase 1 research possible. Primary statistics come from Ministry of Tourism / PIB parliamentary answers. |
| Docs / Artifacts tools | Available. | Can publish a shareable report later if the founder wants one. |
| Budget | Student founder; free tiers only. No purchases, registrations, outreach or public deployment without explicit founder approval. | Shapes every recommendation. |

## Decisions
- D-001: Keep all research in Markdown + CSV under `/docs` (portable, diff-able, free). Move into a GitHub repo once one is connected.
- D-002: Do not start website/product work until Phase 2 (business validation) has evidence. This follows the founder's explicit instruction.
