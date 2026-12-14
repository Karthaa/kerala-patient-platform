export type VerificationStatus = "verified-official" | "third-party" | "self-reported" | "unverified";

export interface HospitalFact {
  label: string;
  value: string;
  status: VerificationStatus;
  source?: string;
}

export interface Hospital {
  slug: string;
  name: string;
  district: "Ernakulam" | "Thiruvananthapuram" | "Kozhikode";
  area: string;
  website?: string;
  internationalDesk: boolean | null;
  internationalServices: string[];
  servicesSource?: string;
  facts: HospitalFact[];
  /** We have no partnerships. Every listing is independent public research. */
  relationship: "publicly-listed";
  lastChecked: string;
}

export const DISTRICTS = ["Ernakulam", "Thiruvananthapuram", "Kozhikode"] as const;

export const hospitals: Hospital[] = [
  {
    slug: "aster-medcity",
    name: "Aster Medcity",
    district: "Ernakulam",
    area: "Cheranalloor, Kochi",
    website: "https://www.asterhospitals.in/hospitals/aster-medcity-kochi",
    internationalDesk: true,
    internationalServices: [
      "Airport pickup and drop",
      "Visa assistance letter and FRRO registration help",
      "In-house interpreters",
      "Foreign exchange at the hospital",
      "Attendant room and nearby hotel tie-ups",
      "Pre-arrival record review and cost estimate",
    ],
    servicesSource: "https://www.asterhospitals.in/hospitals/aster-medcity-kochi/international-patients",
    facts: [
      { label: "Accreditation", value: "JCI accreditation reported in 2015", status: "third-party", source: "https://medicaldialogues.in/aster-medcity-receives-jci-recognition" },
    ],
    relationship: "publicly-listed",
    lastChecked: "2026-12-13",
  },
  {
    slug: "rajagiri-hospital",
    name: "Rajagiri Hospital",
    district: "Ernakulam",
    area: "Aluva",
    website: "https://www.rajagirihospital.com",
    internationalDesk: true,
    internationalServices: [
      "Single-window international patient helpdesk",
      "Tentative treatment plan and estimate from emailed reports",
      "Interpreters and personal escorts",
      "Airport pickup and drop",
      "Visa invitation letters and FRRO certificate",
      "Accommodation near the hospital",
    ],
    servicesSource: "https://www.rajagirihospital.com/International-Patient-Care/",
    facts: [
      { label: "Accreditation", value: "States national and international accreditation; bodies not named on the international page", status: "self-reported", source: "https://www.rajagirihospital.com/International-Patient-Care/" },
    ],
    relationship: "publicly-listed",
    lastChecked: "2026-12-13",
  },
  {
    slug: "amrita-hospital-kochi",
    name: "Amrita Hospital, Kochi",
    district: "Ernakulam",
    area: "Edappally, Kochi",
    website: "https://www.amritahospitals.org/kochi",
    internationalDesk: true,
    internationalServices: [
      "Interpreter and translation assistance",
      "Medical visa invitation letters and embassy liaison",
      "Airport transfers",
      "Rooms and guest house accommodation",
      "Cost estimates from reports sent in advance",
      "Online follow-up from home",
    ],
    servicesSource: "https://www.amritahospitals.org/kochi/international-patients",
    facts: [],
    relationship: "publicly-listed",
    lastChecked: "2026-12-14",
  },
  {
    slug: "vps-lakeshore",
    name: "VPS Lakeshore Hospital",
    district: "Ernakulam",
    area: "Nettoor, Kochi",
    website: "https://www.vpslakeshorehospital.com",
    internationalDesk: true,
    internationalServices: [
      "Consultations and second opinions",
      "Hotel bookings for short and long stays",
      "Ground and aeromedical transport assistance",
      "Customised cuisine and 24-hour guest relations",
      "Multilingual staff",
    ],
    servicesSource: "https://www.vpslakeshorehospital.com/medical-value-travel",
    facts: [],
    relationship: "publicly-listed",
    lastChecked: "2026-12-14",
  },
  {
    slug: "apollo-adlux",
    name: "Apollo Adlux Hospital",
    district: "Ernakulam",
    area: "Karukutty, Angamaly",
    website: "https://apollohospitals.com/hospitals/apollo-adlux-hospital",
    internationalDesk: null,
    internationalServices: [],
    facts: [
      { label: "Accreditation", value: "An NABH accreditation record exists for this hospital; details not yet checked", status: "unverified" },
    ],
    relationship: "publicly-listed",
    lastChecked: "2026-12-13",
  },
  {
    slug: "kimshealth-trivandrum",
    name: "KIMSHEALTH Trivandrum",
    district: "Thiruvananthapuram",
    area: "Anayara",
    website: "https://www.kimshealth.org/trivandrum/",
    internationalDesk: true,
    internationalServices: [],
    facts: [
      { label: "Note", value: "Among the most visited Indian hospitals in a 2018 study of Maldivian medical travellers", status: "third-party", source: "https://globalizationandhealth.biomedcentral.com/track/pdf/10.1186/s12992-018-0375-4" },
    ],
    relationship: "publicly-listed",
    lastChecked: "2026-12-13",
  },
  {
    slug: "ananthapuri-hospitals",
    name: "Ananthapuri Hospitals and Research Institute",
    district: "Thiruvananthapuram",
    area: "Chacka",
    internationalDesk: true,
    internationalServices: ["Dedicated care desk for Maldivian airline passengers", "Airport ambulance transfer for those passengers"],
    servicesSource: "https://www.plus.mv/?p=158981",
    facts: [
      { label: "Note", value: "Partnership with Maldivian (airline) announced March 2026", status: "third-party", source: "https://www.plus.mv/?p=158981" },
    ],
    relationship: "publicly-listed",
    lastChecked: "2026-12-13",
  },
  {
    slug: "meitra-hospital",
    name: "Meitra Hospital",
    district: "Kozhikode",
    area: "Kozhikode",
    website: "https://www.meitra.com",
    internationalDesk: true,
    internationalServices: [
      "Pre-travel teleconsultation",
      "Visa guidance and airport pickup",
      "Arabic-speaking coordinators and halal meals",
      "Telemedicine follow-up after return",
    ],
    servicesSource: "https://www.meitra.com/hub/medical-tourism-to-kerala",
    facts: [
      { label: "Accreditation", value: "States JCI, NABH and NABL accreditation", status: "self-reported", source: "https://www.meitra.com/hub/medical-tourism-to-kerala" },
    ],
    relationship: "publicly-listed",
    lastChecked: "2026-12-13",
  },
];

export function getHospital(slug: string): Hospital | undefined {
  return hospitals.find((h) => h.slug === slug);
}

export function filterHospitals(list: Hospital[], opts: { district?: string; query?: string }): Hospital[] {
  const q = opts.query?.trim().toLowerCase() ?? "";
  return list.filter((h) => {
    if (opts.district && opts.district !== "all" && h.district !== opts.district) return false;
    if (q && !`${h.name} ${h.area} ${h.district}`.toLowerCase().includes(q)) return false;
    return true;
  });
}

export const statusLabel: Record<VerificationStatus, string> = {
  "verified-official": "Verified on official source",
  "third-party": "Reported by a third party",
  "self-reported": "Hospital's own claim",
  unverified: "Not yet verified",
};
