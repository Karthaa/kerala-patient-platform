import type { SPECIALTIES } from "./enquiry";

/**
 * Non-medical guide to how CareShore organises each kind of treatment journey.
 * Examples are common procedures in each area, listed for orientation only.
 * Doctors at the hospital decide what treatment, if any, a patient needs.
 */
export interface TreatmentGuide {
  specialty: (typeof SPECIALTIES)[number];
  slug: string;
  short: string;
  examples: string[];
  weArrange: string[];
  goodToKnow: string;
  stay: "short" | "medium" | "long";
}

export const STAY_LABEL: Record<TreatmentGuide["stay"], string> = {
  short: "Usually a short trip",
  medium: "Plan for a few weeks",
  long: "Often a longer stay",
};

export const treatments: TreatmentGuide[] = [
  {
    specialty: "Orthopaedics and joint care", slug: "orthopaedics",
    short: "Knee and hip replacement, spine and sports injuries.",
    examples: ["Knee replacement", "Hip replacement", "Arthroscopy", "Spine surgery"],
    weArrange: ["Wheelchair-friendly airport pickup", "Ground-floor or lift-access stay near the hospital", "Transport to physiotherapy sessions", "A bystander during the hospital stay", "Follow-up teleconsultation after you fly home"],
    goodToKnow: "Recovery and physiotherapy matter as much as the operation, so we plan your stay around the physiotherapy schedule your doctor sets.",
    stay: "medium",
  },
  {
    specialty: "Cardiology and heart surgery", slug: "cardiac",
    short: "Heart check-ups, angioplasty, bypass and valve procedures.",
    examples: ["Angiography and angioplasty", "Bypass surgery (CABG)", "Valve repair or replacement", "Pacemaker implantation"],
    weArrange: ["Stay within a few minutes of the hospital", "Meals that follow the diet your cardiologist advises", "Night bystander after surgery", "Fit-to-fly paperwork reminders before departure", "Online follow-ups with your treating team"],
    goodToKnow: "The hospital's cardiology team decides when it is safe for you to fly home, so we keep your return date flexible.",
    stay: "medium",
  },
  {
    specialty: "Oncology (cancer care)", slug: "oncology",
    short: "Second opinions, surgery, chemotherapy and radiation therapy.",
    examples: ["Second opinion on a diagnosis", "Cancer surgery", "Chemotherapy cycles", "Radiation therapy"],
    weArrange: ["Long-stay serviced apartment for the family", "A calendar of every appointment and cycle", "Transport on treatment days", "Groceries, laundry and a local SIM", "Help planning trips home between cycles"],
    goodToKnow: "Cancer care often spans weeks or months. We help families settle in, not just arrive.",
    stay: "long",
  },
  {
    specialty: "Neurology and neurosurgery", slug: "neuro",
    short: "Brain and spine care, stroke rehabilitation, epilepsy evaluation.",
    examples: ["Spine surgery", "Brain tumour surgery", "Epilepsy evaluation", "Stroke rehabilitation"],
    weArrange: ["Medical-escort-ready airport transfers when the hospital advises one", "Accessible accommodation", "Rehabilitation transport", "A bystander and daily family updates"],
    goodToKnow: "Some neurological patients need a medical escort to travel. The hospital advises on this, and we arrange the logistics.",
    stay: "long",
  },
  {
    specialty: "Gastroenterology", slug: "gastro",
    short: "Endoscopy, liver and digestive care, gastro surgery.",
    examples: ["Endoscopy and colonoscopy", "Gallbladder surgery", "Liver care", "Bariatric (weight-loss) surgery"],
    weArrange: ["Stay close to the hospital", "Diet-appropriate meals as advised by the hospital", "Transport for tests and reviews", "Interpreter at consultations"],
    goodToKnow: "Dietary needs change before and after many procedures. We follow the hospital's instructions for your meals.",
    stay: "short",
  },
  {
    specialty: "Ophthalmology (eye care)", slug: "eye",
    short: "Cataract, retina, glaucoma and vision correction.",
    examples: ["Cataract surgery", "Retina treatment", "Glaucoma care", "LASIK"],
    weArrange: ["Pickup and drop for every appointment (no driving after eye procedures)", "Short stay near the eye hospital", "An escort for elderly patients", "Follow-up visit scheduling"],
    goodToKnow: "Many eye treatments need only a short trip, but you can't drive straight afterwards, so we handle all the transport.",
    stay: "short",
  },
  {
    specialty: "Dental care", slug: "dental",
    short: "Implants, crowns, root canals and full-mouth treatment.",
    examples: ["Dental implants", "Crowns and bridges", "Root canal treatment", "Smile makeovers"],
    weArrange: ["Accommodation between appointments", "Soft-food meals when needed", "Sightseeing on rest days", "Scheduling for multi-visit treatment"],
    goodToKnow: "Implants can need two trips several months apart. We help you plan both visits.",
    stay: "short",
  },
  {
    specialty: "Rehabilitation and recovery", slug: "rehab",
    short: "Physiotherapy and recovery programmes after illness or surgery.",
    examples: ["Post-surgery physiotherapy", "Stroke rehabilitation", "Sports injury recovery"],
    weArrange: ["Long-stay accessible accommodation", "Daily transport to therapy", "A companion for day-to-day needs", "Progress updates for your family at home"],
    goodToKnow: "Rehabilitation is a routine, so a calm, accessible place to stay makes a real difference.",
    stay: "long",
  },
  {
    specialty: "Health check-up", slug: "checkup",
    short: "Full-body executive health check-ups.",
    examples: ["Executive health check-up", "Cardiac screening", "Women's health check-up"],
    weArrange: ["Airport pickup and hotel", "Fasting-friendly morning transport", "Report collection and translation help", "Time for a Kerala break afterwards"],
    goodToKnow: "Most check-ups take a day or two. Many families combine one with a short holiday.",
    stay: "short",
  },
];

export function getTreatment(slug: string) {
  return treatments.find((t) => t.slug === slug);
}
