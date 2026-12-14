/** Public contact details. Founder's email, published at the founder's request (14 Dec 2026). */
export const CONTACT_EMAIL = "sreehariskartha123@gmail.com";
export const CONTACT_NAME = "Sreehari S Kartha";
export const mailto = (subject = "CareShore enquiry") => `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}`;
