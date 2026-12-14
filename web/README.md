# CareShore web (prototype)

Next.js 16 + TypeScript + Tailwind 4. Public site, hospital directory, enquiry form and a demo coordinator dashboard.

```bash
npm install
npm run dev        # http://localhost:3000  (admin at /admin, synthetic data)
npm test           # unit tests (Vitest)
npm run typecheck && npm run lint
npm run build
```

Production builds refuse to use the in-memory store or show `/admin` unless you set
`CARESHORE_ALLOW_MEMORY_STORE=1` and `CARESHORE_ENABLE_DEMO_ADMIN=1`, on purpose. Real data needs the Supabase backend described in `../docs/10-technical-architecture/architecture.md`.

**Never deploy publicly with the memory store, and never enter real patient data.**
