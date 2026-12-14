import { CONSENT_VERSION, formatEnquiryRef, type EnquiryInput, type EnquiryStatus } from "./enquiry";

export interface Note { id: string; author: string; body: string; createdAt: string }
export interface Communication { id: string; channel: "WhatsApp" | "Email" | "Phone call"; direction: "in" | "out"; summary: string; createdAt: string }
export interface AuditEntry { id: string; actor: string; action: string; createdAt: string }

export interface Enquiry extends Omit<EnquiryInput, "consent"> {
  ref: string;
  createdAt: string;
  status: EnquiryStatus;
  consentAt: string;
  consentVersion: string;
  notes: Note[];
  communications: Communication[];
  audit: AuditEntry[];
  synthetic: boolean;
}

export interface EnquiryRepository {
  create(input: EnquiryInput, now?: Date): Promise<Enquiry>;
  list(filter?: { status?: EnquiryStatus | "all" }): Promise<Enquiry[]>;
  get(ref: string): Promise<Enquiry | undefined>;
  setStatus(ref: string, status: EnquiryStatus, actor: string): Promise<Enquiry>;
  addNote(ref: string, body: string, author: string): Promise<Enquiry>;
  addCommunication(ref: string, c: Omit<Communication, "id" | "createdAt">, actor: string): Promise<Enquiry>;
}

let idCounter = 0;
const nextId = () => `${Date.now().toString(36)}-${(++idCounter).toString(36)}`;

export class MemoryEnquiryRepository implements EnquiryRepository {
  private items = new Map<string, Enquiry>();
  private seqByYear = new Map<number, number>();

  async create(input: EnquiryInput, now = new Date()): Promise<Enquiry> {
    const year = now.getUTCFullYear();
    const seq = (this.seqByYear.get(year) ?? 0) + 1;
    this.seqByYear.set(year, seq);
    const ts = now.toISOString();
    const { consent: _consent, ...rest } = input;
    void _consent;
    const enquiry: Enquiry = {
      ...rest,
      ref: formatEnquiryRef(year, seq),
      createdAt: ts,
      status: "new",
      consentAt: ts,
      consentVersion: CONSENT_VERSION,
      notes: [],
      communications: [],
      audit: [{ id: nextId(), actor: "website", action: "Enquiry submitted with consent", createdAt: ts }],
      synthetic: false,
    };
    this.items.set(enquiry.ref, enquiry);
    return enquiry;
  }

  async list(filter?: { status?: EnquiryStatus | "all" }): Promise<Enquiry[]> {
    const all = [...this.items.values()].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    return filter?.status && filter.status !== "all" ? all.filter((e) => e.status === filter.status) : all;
  }

  async get(ref: string) {
    return this.items.get(ref);
  }

  private must(ref: string): Enquiry {
    const e = this.items.get(ref);
    if (!e) throw new Error(`Enquiry ${ref} not found`);
    return e;
  }

  async setStatus(ref: string, status: EnquiryStatus, actor: string) {
    const e = this.must(ref);
    if (e.status !== status) {
      e.audit.push({ id: nextId(), actor, action: `Status changed from ${e.status} to ${status}`, createdAt: new Date().toISOString() });
      e.status = status;
    }
    return e;
  }

  async addNote(ref: string, body: string, author: string) {
    const e = this.must(ref);
    const text = body.trim().slice(0, 2000);
    if (!text) throw new Error("Note is empty");
    const createdAt = new Date().toISOString();
    e.notes.push({ id: nextId(), author, body: text, createdAt });
    e.audit.push({ id: nextId(), actor: author, action: "Added internal note", createdAt });
    return e;
  }

  async addCommunication(ref: string, c: Omit<Communication, "id" | "createdAt">, actor: string) {
    const e = this.must(ref);
    const createdAt = new Date().toISOString();
    e.communications.push({ ...c, summary: c.summary.trim().slice(0, 1000), id: nextId(), createdAt });
    e.audit.push({ id: nextId(), actor, action: `Logged ${c.direction === "in" ? "incoming" : "outgoing"} ${c.channel}`, createdAt });
    return e;
  }

  /** Loads clearly fake demo records. Never call with real data. */
  async seedSynthetic() {
    const demo: Array<[EnquiryInput, EnquiryStatus, number]> = [
      [{ name: "Demo Patient A", planStage: "A doctor has recommended a procedure or surgery", condition: "DEMO: knee replacement advised", services: ["Hospital shortlist and estimates", "Airport or seaport pickup and drop", "Accommodation near the hospital", "Bystander (companion) support"], meetingMode: "WhatsApp call", meetingTime: "Evenings", country: "Maldives", contactMethod: "WhatsApp", contactValue: "+960 000 0001", specialty: "Orthopaedics and joint care", message: "DEMO: Family of four needs a 3-week stay near the hospital in Kochi.", travelWindow: "February 2027", budget: "US$2,000–5,000", language: "Dhivehi", consent: "yes" }, "coordinating", 9],
      [{ name: "Demo Patient B", planStage: "I have a diagnosis and need treatment", condition: "", services: ["Hospital shortlist and estimates"], meetingMode: "Video call", meetingTime: "", country: "Oman", contactMethod: "Email", contactValue: "demo.b@example.com", specialty: "Cardiology and heart surgery", message: "DEMO: Wants written estimates from two accredited hospitals before deciding.", travelWindow: "March 2027", budget: "Prefer not to say", language: "Arabic", consent: "yes" }, "under-review", 6],
      [{ name: "Demo Patient C", planStage: "Just exploring options", condition: "", services: ["Local transport during stay", "Interpreter liaison", "Bystander (companion) support"], meetingMode: "Phone call", meetingTime: "Weekday mornings", country: "Maldives", contactMethod: "Phone call", contactValue: "+960 000 0003", specialty: "Health check-up", message: "DEMO: Elderly parent, needs wheelchair-friendly transport and an interpreter.", travelWindow: "January 2027", budget: "Under US$2,000", language: "Dhivehi", consent: "yes" }, "contacted", 3],
      [{ name: "Demo Patient D", planStage: "Just exploring options", condition: "", services: [], meetingMode: "Video call", meetingTime: "", country: "United Arab Emirates", contactMethod: "WhatsApp", contactValue: "+971 00 000 0004", specialty: "Not sure yet", message: "DEMO: Asking how the service works and what it costs.", travelWindow: "", budget: "Prefer not to say", language: "English", consent: "yes" }, "new", 1],
      [{ name: "Demo Patient E", planStage: "Just exploring options", condition: "", services: [], meetingMode: "Video call", meetingTime: "", country: "Oman", contactMethod: "Email", contactValue: "demo.e@example.com", specialty: "Ophthalmology (eye care)", message: "DEMO: Decided to get treatment at home instead.", travelWindow: "", budget: "Prefer not to say", language: "Arabic", consent: "yes" }, "closed-lost", 14],
    ];
    const base = Date.UTC(2026, 11, 14, 9, 0, 0);
    for (const [input, status, daysAgo] of demo) {
      const e = await this.create(input, new Date(base - daysAgo * 86_400_000));
      e.synthetic = true;
      if (status !== "new") await this.setStatus(e.ref, status, "demo-coordinator");
      if (status === "coordinating") await this.addNote(e.ref, "DEMO: Shared three accredited hospitals from the directory; patient chose two to request estimates from.", "demo-coordinator");
    }
  }
}

declare global {
  var __careshoreRepo: MemoryEnquiryRepository | undefined;
  var __careshoreSeed: Promise<void> | undefined;
}

/** True when the Supabase database is configured (server-side env vars only). */
export function databaseConfigured(): boolean {
  return Boolean(process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY);
}

/**
 * Uses Supabase when SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are set.
 * Otherwise falls back to the in-memory demo store, which refuses to run in
 * production unless explicitly enabled, so real data never silently lands in memory.
 */
export async function getRepository(): Promise<EnquiryRepository> {
  if (databaseConfigured()) {
    const { SupabaseEnquiryRepository } = await import("./supabase-repository");
    return new SupabaseEnquiryRepository(process.env.SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!);
  }
  if (process.env.NODE_ENV === "production" && process.env.CARESHORE_ALLOW_MEMORY_STORE !== "1") {
    throw new Error("Memory store disabled in production. Configure the database backend first.");
  }
  if (!globalThis.__careshoreRepo) {
    globalThis.__careshoreRepo = new MemoryEnquiryRepository();
    globalThis.__careshoreSeed = globalThis.__careshoreRepo.seedSynthetic();
  }
  await globalThis.__careshoreSeed;
  return globalThis.__careshoreRepo;
}
