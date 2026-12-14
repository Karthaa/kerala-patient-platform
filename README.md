<div align="center">

<img src="docs/08-brand-strategy/logo/careshore-logo.svg" alt="CareShore" width="280" />

### Your shore of care in Kerala

**World-class treatment in Kerala, with everything around the hospital taken care of.**

<a href="https://careshore-kerala.vercel.app"><img src="https://img.shields.io/badge/Live%20site-careshore--kerala.vercel.app-0E6B66?style=for-the-badge&logo=vercel&logoColor=white" alt="Live site" /></a>
<a href="https://careshore-kerala.vercel.app/enquire"><img src="https://img.shields.io/badge/Book-free%20consultation-E8A33D?style=for-the-badge" alt="Book a free consultation" /></a>

<img src="https://img.shields.io/badge/status-launch%20phase-B5532A?style=flat-square" alt="Status" />
<img src="https://img.shields.io/badge/Next.js-16-0B3A3A?style=flat-square&logo=nextdotjs&logoColor=white" alt="Next.js" />
<img src="https://img.shields.io/badge/React-19-0E6B66?style=flat-square&logo=react&logoColor=white" alt="React" />
<img src="https://img.shields.io/badge/TypeScript-5-0B3A3A?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript" />
<img src="https://img.shields.io/badge/Tailwind-4-0E6B66?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind" />
<img src="https://img.shields.io/badge/Supabase-Postgres-0B3A3A?style=flat-square&logo=supabase&logoColor=white" alt="Supabase" />

<sub><a href="#-the-problem">Problem</a> · <a href="#-the-solution">Solution</a> · <a href="#-why-kerala">Why Kerala</a> · <a href="#-the-patient-journey">Journey</a> · <a href="#-whats-built">Product</a> · <a href="#-how-it-works-under-the-hood">Tech</a> · <a href="#-roadmap">Roadmap</a> · <a href="#-meet-the-founder">Founder</a></sub>

</div>

<br/>

<img src="docs/screenshots/home.png" alt="CareShore home page" />

> **Kerala gives you the hospital. CareShore gives you everything around it.**
> Pickup · stay · meals · a bystander at the bedside · translation · recovery. One coordinator, from the first call to the flight home.

---

## 🩺 The problem

Families from the Maldives and the Gulf already travel to India for surgery. The operation is the part they plan for. **Everything else is the part that hurts.**

- 🏨 **Where do we stay** for three weeks near the hospital?
- 🚕 **How do we get around** a city we don't know?
- 🛏️ **Who sits with the patient** at night so the family can rest?
- 🗣️ **How do we talk to staff** in Dhivehi or Arabic?
- 💸 **How much will it all cost?** Nobody puts it in writing.

The numbers back this up. In a study of 815 Maldivian medical travellers, the median hospital bill was about **US$670**, but spending **outside** the hospital (stay, food, transport) was about **US$2,450**, several times higher.[^mv] Public schemes like the Maldives' Aasandha help with treatment, not with weeks of living away from home.

## 💡 The solution

**CareShore is an independent, non-clinical coordinator for international patients coming to Kerala.** We don't treat anyone. We make sure the family never has to figure out the rest alone.

| ✈️ Arrive | 🏠 Stay | 🤝 Care | 🔁 Return |
|---|---|---|---|
| Airport and seaport pickup at Kochi, Thiruvananthapuram and Kozhikode | Apartments and hotels near the hospital, sized for the family | A **bystander** (companion) by day, night or full-time | Recovery stay, follow-up booking, and help with reports to take home |
| e-Medical visa guidance | Halal and special-diet meals | Interpreter liaison (Arabic, Dhivehi, Hindi) | Local SIM and money exchange help |

**Our promises**
- 🛡️ **On the patient's side.** No hospital partnerships and no referral payments, so our comparisons stay honest.
- 🩻 **Doctors decide, we organise.** We never give medical advice.
- 🧾 **Every cost in writing.** Hospital estimates come from hospitals. Our quote is agreed before anyone pays.
- ✅ **No made-up claims.** No fake testimonials, partnerships or savings figures. Every hospital fact links to its source.

## 🌴 Why Kerala

| | |
|---|---|
| 💰 **High-quality care at a fraction of the cost** | A Commonwealth Fund case study reports open-heart surgery at Narayana Health, a large Indian hospital group, averaging **under US$2,000**, against **over US$100,000** at a US research hospital, with 30-day bypass mortality of **1.4% vs 1.9%** in the US.[^cwf] CareShore never quotes treatment prices itself: only hospitals can, after reviewing a case. |
| 🏥 **Strong health system** | Kerala has India's lowest infant mortality rate: **5 per 1,000 live births** (SRS 2023).[^imr] It also has accredited multispecialty hospitals in Kochi, Thiruvananthapuram and Kozhikode. |
| 🛫 **Close to our patients** | Well connected to the Gulf by air, and a short flight from Malé. |
| 🤲 **Hospitality is the culture** | Kerala already hosts visitors from around the world for tourism and Ayurveda. |

## 🧭 The patient journey

```mermaid
flowchart LR
    A([🌍 Family abroad]) --> B[📝 Plan the trip<br/>or send a 2-minute request]
    B --> C[📞 Free one-on-one call<br/>video · WhatsApp · phone]
    C --> D[🏥 Hospitals review the case<br/>with consent, send estimates]
    D --> E[🧾 Written quote<br/>family chooses]
    E --> F[📅 Dates fixed<br/>visa guidance]
    F --> G[✈️ Pickup, stay, meals,<br/>bystander, interpreter]
    G --> H([🏡 Home, follow-up booked])

    style A fill:#E3EFEA,stroke:#0E6B66,color:#10201E
    style H fill:#E3EFEA,stroke:#0E6B66,color:#10201E
    style C fill:#E8A33D,stroke:#B5532A,color:#10201E
    style E fill:#0B3A3A,stroke:#0B3A3A,color:#FFFFFF
```

| Step | What happens | Who does it |
|---|---|---|
| 1. Plan | Patient uses the [journey planner](https://careshore-kerala.vercel.app/plan) or the [consultation form](https://careshore-kerala.vercel.app/enquire). No medical files. | Patient |
| 2. Call | Free consultation in the patient's language. We listen, explain, and agree the help needed. | CareShore coordinator |
| 3. Opinion | With written consent, reports go securely to hospitals the patient chooses. Hospitals reply with their own opinion and estimate. | Hospitals |
| 4. Quote | We share hospital estimates unedited and send our own written quote. | CareShore |
| 5. Travel | We fix dates, then arrange pickup, stay, meals, bystander, transport and interpretation. | CareShore, with local partners (being set up) |
| 6. Home | We book follow-up and stay in touch after the family flies home. | CareShore |

## 🖥️ What's built

<table>
<tr>
<td width="50%"><img src="docs/screenshots/journey-planner.png" alt="Journey planner" /><br/><b>🗺️ Journey planner</b><br/>Pick a treatment, country and the help you need, and see every step from visa to flight home. One click sends the plan into the consultation form.</td>
<td width="50%"><img src="docs/screenshots/treatments.png" alt="Treatments" /><br/><b>🩺 Treatments explorer</b><br/>9 treatment areas, with what we arrange around each one and how long families usually stay.</td>
</tr>
<tr>
<td width="50%"><img src="docs/screenshots/hospital-directory.png" alt="Hospital directory" /><br/><b>🏥 Hospital directory</b><br/>12 Kerala hospitals from public sources. Search and filter by district. Every fact shows its source and verification status.</td>
<td width="50%"><img src="docs/screenshots/consultation-form.png" alt="Consultation form" /><br/><b>📝 Free consultation request</b><br/>4 short steps, consent-first, tap-to-pick services. Each request gets a reference such as <code>CS-2026-0001</code>.</td>
</tr>
</table>

<p align="center"><img src="docs/screenshots/mobile-home.png" alt="CareShore on a phone" width="280" /><br/><sub>📱 Mobile-first, with a booking button always in reach.</sub></p>

**Also included**
- 🔐 **Staff dashboard** at `/admin`: enquiries, status pipeline, notes, communication log, a full audit trail and a one-click JSON backup, behind a staff login.
- ❓ **FAQ** answering the questions families ask first, also marked up for Google.
- 🔎 **SEO**: sitemap, robots rules, Open Graph image and structured data.
- 📊 **Cookieless analytics** to see which pages bring families in.

## ⚙️ How it works under the hood

```mermaid
sequenceDiagram
    autonumber
    actor P as 👪 Patient
    participant W as 🌐 Website (Next.js on Vercel)
    participant S as ⚙️ Server Action
    participant DB as 🗄️ Supabase Postgres
    actor C as 🧑‍💼 Coordinator

    P->>W: Fills the 4-step consultation form
    W->>S: Submit (with explicit consent)
    S->>S: Validate with Zod, check spam trap
    S->>DB: create_enquiry() via REST, service key server-only
    DB-->>S: New reference CS-YYYY-NNNN + audit event
    S-->>P: "Your reference number is CS-2026-0001"
    C->>W: Opens /admin (staff login)
    W->>DB: Read enquiries and history
    C->>W: Update status, add notes, log calls
    W->>DB: Saved, with an audit trail
```

| Layer | Choice | Why |
|---|---|---|
| 🧱 Web app | Next.js 16 (App Router, Server Actions), React 19, TypeScript | Fast pages, server-side form handling, no secrets in the browser |
| 🎨 Design | Tailwind CSS 4, Fraunces + Inter, custom motion | Calm, premium and accessible ([brand guide](docs/08-brand-strategy/brand-guide.md)) |
| ✅ Validation | Zod | The same rules on every submission |
| 🗄️ Database | Supabase Postgres via REST | Row Level Security on, no public access, atomic reference numbers |
| 🔐 Staff access | HTTP Basic auth in the proxy, checked again on the server | Simple and strong for a small team |
| 🚀 Hosting | Vercel | Deploys automatically from `main` |
| 📊 Analytics | Vercel Web Analytics | Cookieless, no personal identifiers |
| 🧪 Tests | Vitest, plus end-to-end checks before each release | Form, validation, admin and database flows |

### 🔒 Privacy by design
- Medical reports are **never uploaded through the website**.
- Enquiries need **explicit consent**, and only staff can see them.
- The database blocks all public access. The service key lives only on the server.
- Data is deleted **24 months after a case closes**, or sooner on request.

### 🗂️ Project structure

```
kerala-patient-platform/
├── web/                      # The website and staff dashboard (Next.js)
│   ├── src/app/              # Pages: home, plan, treatments, hospitals, enquire, admin, legal
│   ├── src/components/       # Brand, layout and UI components
│   ├── src/lib/              # Data, validation, database and auth logic (+ tests)
│   └── supabase/migrations/  # Database schema
└── docs/                     # Founder's workbook: research, legal, business, brand, ops
```

### ▶️ Run it locally

```bash
cd web
npm install
cp .env.example .env.local   # leave the Supabase values empty to use the in-memory demo store
npm run dev                  # http://localhost:3000
npm test                     # unit tests
```

Environment variables are listed in [`web/.env.example`](web/.env.example). Never commit real keys.

## 📚 Research behind it

This project started with research, not code. The [`docs/`](docs) folder is the full founder's workbook:

| Area | Read |
|---|---|
| 📊 Market data (Ministry of Tourism parliamentary answers) | [India and Kerala market](docs/02-market-research/india-kerala-market-and-institutions.md) |
| 🥊 Competitors | [Competitor analysis](docs/03-competitor-analysis/competitor-analysis.md) |
| 👪 Patient evidence | [Public patient evidence](docs/04-customer-research/public-patient-evidence.md) |
| ⚖️ Legal and compliance | [Regulatory findings](docs/06-legal-and-compliance/initial-regulatory-findings.md) |
| 💼 Business model | [Business model](docs/07-business-model/business-model.md) |
| 🎨 Brand | [Brand guide](docs/08-brand-strategy/brand-guide.md) |
| 🛠️ Operations | [Service SOPs](docs/12-operations-and-sop/service-sops.md) |
| ⚠️ Risks | [Risk register](docs/16-risk-register/risk-register.csv) |

Start with the [status dashboard](docs/00-status-dashboard.md).

## 🛣️ Roadmap

- [x] Market, competitor and regulatory research
- [x] Brand identity, website, journey planner and hospital directory
- [x] Live consultation requests with a secure staff dashboard
- [ ] First families coordinated (pilot)
- [ ] WhatsApp line for instant contact
- [ ] Vetted partner network for stay, transport and bystander care
- [ ] Company registration and trademark

## 👋 Meet the founder

<table>
<tr>
<td width="170" align="center" valign="top">
<img src="docs/assets/founder.jpg" alt="Sreehari S Kartha" width="150" style="border-radius:50%" />
</td>
<td valign="top">

### Sreehari S Kartha
**Founder, CareShore** · Kerala, India

I'm a student from Kerala building CareShore from the ground up: the research, the brand, the website and the operations. I started it because families who travel here for treatment deserve someone local who handles everything around the hospital, honestly and in writing.

<a href="https://www.linkedin.com/in/sreehariskartha/"><img src="https://img.shields.io/badge/LinkedIn-sreehariskartha-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white" alt="LinkedIn" /></a>
<a href="https://github.com/Karthaa"><img src="https://img.shields.io/badge/GitHub-Karthaa-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub" /></a>
<a href="mailto:sreehariskartha123@gmail.com"><img src="https://img.shields.io/badge/Email-sreehariskartha123-EA4335?style=for-the-badge&logo=gmail&logoColor=white" alt="Email" /></a>
<a href="https://careshore-kerala.vercel.app"><img src="https://img.shields.io/badge/Website-CareShore-0E6B66?style=for-the-badge&logo=googlechrome&logoColor=white" alt="Website" /></a>

</td>
</tr>
</table>

**Hospitals, families, partners and anyone who wants to help build this: I'd love to hear from you.**

---

<div align="center">
<sub>CareShore is a new, independent, non-clinical coordination service in its launch phase. It is not yet a registered company. It does not provide medical advice, diagnosis or treatment, and has no partnerships with any hospital. In a medical emergency, contact local emergency services.</sub>
<br/><br/>
<sub>Made in Kerala 🌴</sub>
</div>

[^cwf]: The Commonwealth Fund, *Expanding Access to Low-Cost, High-Quality Tertiary Care* (case study on Narayana Health, Nov 2017). Narayana Health is based in Bengaluru, not Kerala. https://www.commonwealthfund.org/publications/case-study/2017/nov/expanding-access-low-cost-high-quality-tertiary-care
[^imr]: Sample Registration System 2023, as reported by The Wire: https://thewire.in/health/kerala-infant-mortality-lowest-srs-2023
[^mv]: *Globalization and Health* (2018), cross-sectional study of 815 Maldivian medical travellers, Jun–Dec 2013. https://globalizationandhealth.biomedcentral.com/track/pdf/10.1186/s12992-018-0375-4
