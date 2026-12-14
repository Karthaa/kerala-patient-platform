import type { SVGProps } from "react";

/** Simple 24px line icons drawn for CareShore (stroke uses currentColor). */
const base = { width: 24, height: 24, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true } as const;
type P = SVGProps<SVGSVGElement>;

export const IconChat = (p: P) => <svg {...base} {...p}><path d="M4 5h16v10H9l-5 4z" /><path d="M8 9h8M8 12h5" /></svg>;
export const IconHospital = (p: P) => <svg {...base} {...p}><path d="M4 21V7l8-4 8 4v14" /><path d="M12 9v6M9 12h6" /><path d="M2 21h20" /></svg>;
export const IconCalendar = (p: P) => <svg {...base} {...p}><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4" /><path d="m9 15 2 2 4-4" /></svg>;
export const IconPlane = (p: P) => <svg {...base} {...p}><path d="M10.5 13.5 3 11l1.5-1.5 8 .5 4-4.5a2 2 0 0 1 3 3l-4.5 4 .5 8L14 22l-2.5-7.5" /><path d="m6 18 2-2" /></svg>;
export const IconCompanion = (p: P) => <svg {...base} {...p}><circle cx="8" cy="7" r="3" /><circle cx="16.5" cy="8.5" r="2.5" /><path d="M2.5 20a5.5 5.5 0 0 1 11 0" /><path d="M13.5 15.5a4.5 4.5 0 0 1 8 3.5" /></svg>;
export const IconBed = (p: P) => <svg {...base} {...p}><path d="M3 18V6M3 14h18v4M21 14v-2a3 3 0 0 0-3-3h-7v5" /><circle cx="7" cy="11" r="2" /></svg>;
export const IconMeal = (p: P) => <svg {...base} {...p}><path d="M4 13h16a8 8 0 0 1-16 0z" /><path d="M9 4c0 2 1.5 2 1.5 4M13 4c0 2 1.5 2 1.5 4" /></svg>;
export const IconCar = (p: P) => <svg {...base} {...p}><path d="M5 16V11l2-5h10l2 5v5" /><path d="M3 16h18v3H3z" /><circle cx="7.5" cy="13" r=".8" /><circle cx="16.5" cy="13" r=".8" /></svg>;
export const IconLanguage = (p: P) => <svg {...base} {...p}><path d="M4 5h8M8 3v2M5.5 5c.5 3 2.5 5.5 5 6.5M10.5 5c-.5 3-2.5 5.5-5 6.5" /><path d="m12 21 4-9 4 9M13.5 18h5" /></svg>;
export const IconDocument = (p: P) => <svg {...base} {...p}><path d="M6 3h8l4 4v14H6z" /><path d="M14 3v4h4M9 12h6M9 16h6" /></svg>;
export const IconHeart = (p: P) => <svg {...base} {...p}><path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z" /></svg>;
export const IconShield = (p: P) => <svg {...base} {...p}><path d="M12 3 4.5 6v5.5c0 4.5 3.2 8 7.5 9.5 4.3-1.5 7.5-5 7.5-9.5V6z" /><path d="m9 12 2 2 4-4" /></svg>;
export const IconPerson = (p: P) => <svg {...base} {...p}><circle cx="12" cy="8" r="3.5" /><path d="M5 20a7 7 0 0 1 14 0" /></svg>;
export const IconReceipt = (p: P) => <svg {...base} {...p}><path d="M6 3h12v18l-3-2-3 2-3-2-3 2z" /><path d="M9 8h6M9 12h6M9 16h3" /></svg>;
export const IconCheck = (p: P) => <svg {...base} {...p}><path d="m5 12 4.5 4.5L19 7" /></svg>;
export const IconArrow = (p: P) => <svg {...base} {...p}><path d="M5 12h14M13 6l6 6-6 6" /></svg>;
export const IconSim = (p: P) => <svg {...base} {...p}><path d="M7 3h7l4 4v14H7z" /><rect x="9.5" y="11" width="6" height="6" rx="1" /></svg>;
