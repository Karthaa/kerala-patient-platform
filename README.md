<div align="center">

<img src="docs/08-brand-strategy/logo/careshore-logo.svg" alt="CareShore" width="260" />

### Your shore of care in Kerala

**World-class treatment in Kerala, with everything around the hospital taken care of.**

[**Visit the live site →**](https://careshore-kerala.vercel.app)

![Status](https://img.shields.io/badge/status-launch%20phase-E8A33D?style=flat-square)
![Next.js](https://img.shields.io/badge/Next.js-16-0B3A3A?style=flat-square&logo=nextdotjs)
![Supabase](https://img.shields.io/badge/Supabase-Postgres-0E6B66?style=flat-square&logo=supabase&logoColor=white)
![Vercel](https://img.shields.io/badge/hosted%20on-Vercel-10201E?style=flat-square&logo=vercel)

</div>

---

<img src="docs/screenshots/home.png" alt="CareShore home page" />

## The idea in one line

Families from the Maldives and the Gulf already travel to Kerala for surgery. **CareShore is the one coordinator who looks after everything outside the operating room**: the airport pickup, a place to stay near the hospital, meals, a bystander at the bedside, an interpreter, and the follow-up after they fly home.

## Why I'm building this

I'm **Sreehari S Kartha**, a student from Kerala. While researching medical travel, one pattern kept showing up. A family arrives for an operation that costs a fraction of what it would cost at home. Then they spend weeks working out everything else on their own: where to stay, how to get around, who sits with the patient at night, and how to talk to staff in another language.

Two things convinced me there's a real gap.

**1. Good care in India can cost far less.** A Commonwealth Fund case study reports that open-heart surgery at Narayana Health, a large Indian hospital group, averaged *less than US$2,000*. The same procedure at a US research hospital *typically costs more than US$100,000*. The study also reports a 30-day mortality rate after bypass surgery of 1.4%, against 1.9% in the US.[^cwf] Prices vary by hospital and case, so CareShore never quotes treatment prices itself. Only hospitals can do that, after reviewing a patient's reports.

**2. Kerala is a natural home for this.** It has some of the best health indicators in India, including the country's lowest infant mortality rate (5 per 1,000 live births, SRS 2023)[^imr]. It has accredited multispecialty hospitals in Kochi, Thiruvananthapuram and Kozhikode. It is well connected to the Gulf by air and is a short flight from Malé. And it has a long tradition of hospitality.

**The hidden cost is outside the hospital.** In a study of 815 Maldivian medical travellers, the median hospital bill was about **US$670**, but non-medical spending (stay, food, transport) was about **US$2,450**, several times higher.[^mv] Public schemes such as the Maldives' Aasandha help with treatment, not with weeks of living away from home. **That is the problem CareShore solves.**

> Kerala gives you the hospital. CareShore gives you everything around it.

## How it works

| Step | What happens |
|---|---|
| **1. Tell us your plan** | A two-minute form, or plan your whole trip interactively first. No medical files. |
| **2. Free one-on-one call** | A coordinator meets you by video, WhatsApp or phone, in your language. |
| **3. Hospitals give their opinion** | With your consent, accredited hospitals review your case and send their own estimates, unedited. |
| **4. Quote in writing** | You choose the hospital. We fix the dates and send a written quote for only the services you want. |
| **5. We look after the rest** | Pickup, stay, meals, bystander, transport and recovery, until you're home and follow-up is booked. |

**What we arrange:** airport and seaport pickup · stay near the hospital · bystander (companion) care · halal and special-diet meals · local transport · Arabic, Dhivehi and Hindi help · e-Medical visa guidance · local SIM and money exchange · recovery stay and follow-up.

## What we stand for

- **On the patient's side.** We have **no partnerships** with hospitals and take no referral payments, so our comparisons stay honest.
- **Doctors decide, we organise.** CareShore never gives medical advice. Diagnosis and treatment belong to the hospital's doctors.
- **Every cost in writing.** Hospital estimates come from hospitals. Our quote is agreed before anyone pays anything.
- **No made-up claims.** No fake testimonials, partnerships or savings figures. Every hospital fact on the site links to its public source.

## The product

<table>
<tr>
<td width="50%"><img src="docs/screenshots/journey-planner.png" alt="Journey planner" /><br/><b>Journey planner</b>: pick a treatment, country and the help you need, and see every step from visa to flight home.</td>
<td width="50%"><img src="docs/screenshots/treatments.png" alt="Treatments" /><br/><b>Treatments</b>: 9 treatment areas, with what we arrange around each one and how long families usually stay.</td>
</tr>
<tr>
<td width="50%"><img src="docs/screenshots/hospital-directory.png" alt="Hospital directory" /><br/><b>Hospital directory</b>: 12 Kerala hospitals from public sources, each fact marked with its source and verification status.</td>
<td width="50%"><img src="docs/screenshots/consultation-form.png" alt="Consultation form" /><br/><b>Free consultation request</b>: 4 short steps, consent-first, with a reference number such as CS-2026-0001.</td>
</tr>
</table>

<p align="center"><img src="docs/screenshots/mobile-home.png" alt="CareShore on a phone" width="300" /></p>

Behind the site is a **staff dashboard** for coordinators: enquiries, status tracking, notes, a communication log, a full audit trail, and a one-click JSON backup. It is protected by a staff login.

## Under the hood

| Layer | Choice | Why |
|---|---|---|
| Web app | Next.js 16 (App Router, Server Actions), React 19, TypeScript | Fast pages, server-side form handling, no client secrets |
| Styling | Tailwind CSS 4, Fraunces + Inter | A calm, premium look ([brand guide](docs/08-brand-strategy/brand-guide.md)) |
| Validation | Zod | The same rules on every submission |
| Database | Supabase Postgres via REST | Row Level Security on, no public access, service key server-only |
| Hosting | Vercel | Deploys automatically from `main` |
| Analytics | Vercel Web Analytics | Cookieless, no personal identifiers |
| Tests | Vitest | Unit tests, plus end-to-end checks of the form and dashboard before each release |

**Privacy by design:** medical reports are never uploaded through the website. Enquiries need explicit consent, are visible only to staff, and are deleted 24 months after a case closes, or sooner on request.

### Run it locally

```bash
cd web
npm install
cp .env.example .env.local   # leave the Supabase values empty to use the in-memory demo store
npm run dev                  # http://localhost:3000
npm test                     # unit tests
```

Database schema: [`web/supabase/migrations`](web/supabase/migrations). Environment variables are listed in [`web/.env.example`](web/.env.example). Never commit real keys.

## Research behind it

This project started with research, not code. The [`docs/`](docs) folder holds the full founder's workbook: market data from Ministry of Tourism parliamentary answers, competitor analysis, the legal and compliance review, the business model, the financial model, operations SOPs, and a risk register. Start with the [status dashboard](docs/00-status-dashboard.md).

## Where we are

- [x] Market, competitor and regulatory research
- [x] Brand, website, journey planner and hospital directory
- [x] Live consultation requests with a secure staff dashboard
- [ ] First families coordinated (pilot)
- [ ] Company registration and trademark
- [ ] WhatsApp line and partner network for stay and bystander care

## Founder

**Sreehari S Kartha**, founder of CareShore

- LinkedIn: [linkedin.com/in/sreehariskartha](https://www.linkedin.com/in/sreehariskartha/)
- GitHub: [@Karthaa](https://github.com/Karthaa)
- Email: [sreehariskartha123@gmail.com](mailto:sreehariskartha123@gmail.com)
- Website: [careshore-kerala.vercel.app](https://careshore-kerala.vercel.app)

If you're a hospital, a family considering treatment in Kerala, or someone who wants to help build this, I'd love to hear from you.

---

<sub>CareShore is a new, independent, non-clinical coordination service in its launch phase. It is not yet a registered company. It does not provide medical advice, diagnosis or treatment, and has no partnerships with any hospital. In a medical emergency, contact local emergency services.</sub>

[^cwf]: The Commonwealth Fund, *Expanding Access to Low-Cost, High-Quality Tertiary Care* (case study on Narayana Health, Nov 2017). Narayana Health is based in Bengaluru, not Kerala. https://www.commonwealthfund.org/publications/case-study/2017/nov/expanding-access-low-cost-high-quality-tertiary-care
[^imr]: Sample Registration System 2023, as reported by The Wire: https://thewire.in/health/kerala-infant-mortality-lowest-srs-2023
[^mv]: *Globalization and Health* (2018), cross-sectional study of 815 Maldivian medical travellers, Jun–Dec 2013. https://globalizationandhealth.biomedcentral.com/track/pdf/10.1186/s12992-018-0375-4
