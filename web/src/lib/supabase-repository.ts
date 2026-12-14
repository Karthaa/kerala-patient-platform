import { CONSENT_VERSION, type EnquiryInput, type EnquiryStatus } from "./enquiry";
import type { AuditEntry, Communication, Enquiry, EnquiryRepository, Note } from "./repository";

/**
 * Stores enquiries in Supabase (Postgres) through its REST API.
 * Server-only: uses the service role key, which bypasses Row Level Security.
 * Never import this from a client component, and never expose the key to the browser.
 */

type Row = {
  ref: string; created_at: string; status: EnquiryStatus; name: string; country: string;
  contact_method: Enquiry["contactMethod"]; contact_value: string; specialty: Enquiry["specialty"];
  plan_stage: Enquiry["planStage"]; condition: string; message: string; services: Enquiry["services"];
  meeting_mode: Enquiry["meetingMode"]; meeting_time: string; travel_window: string; budget: Enquiry["budget"];
  language: Enquiry["language"]; consent_at: string; consent_version: string; synthetic: boolean;
};
type EventRow = {
  id: number; enquiry_ref: string; kind: "note" | "communication" | "audit"; actor: string; body: string;
  channel: Communication["channel"] | null; direction: Communication["direction"] | null; created_at: string;
};

type Fetch = typeof fetch;

export function toEnquiry(row: Row, events: EventRow[]): Enquiry {
  const mine = events.filter((e) => e.enquiry_ref === row.ref).sort((a, b) => a.created_at.localeCompare(b.created_at));
  const notes: Note[] = mine.filter((e) => e.kind === "note").map((e) => ({ id: String(e.id), author: e.actor, body: e.body, createdAt: e.created_at }));
  const communications: Communication[] = mine.filter((e) => e.kind === "communication").map((e) => ({
    id: String(e.id), channel: e.channel ?? "WhatsApp", direction: e.direction ?? "out", summary: e.body, createdAt: e.created_at,
  }));
  const audit: AuditEntry[] = mine.filter((e) => e.kind === "audit").map((e) => ({ id: String(e.id), actor: e.actor, action: e.body, createdAt: e.created_at }));
  return {
    ref: row.ref, createdAt: row.created_at, status: row.status, name: row.name, country: row.country,
    contactMethod: row.contact_method, contactValue: row.contact_value, specialty: row.specialty, planStage: row.plan_stage,
    condition: row.condition, message: row.message, services: row.services ?? [], meetingMode: row.meeting_mode,
    meetingTime: row.meeting_time, travelWindow: row.travel_window, budget: row.budget, language: row.language,
    consentAt: row.consent_at, consentVersion: row.consent_version, synthetic: row.synthetic,
    notes, communications, audit,
  };
}

export class SupabaseEnquiryRepository implements EnquiryRepository {
  constructor(private url: string, private key: string, private fetcher: Fetch = fetch) {}

  private async call<T>(path: string, init: RequestInit = {}): Promise<T> {
    const res = await this.fetcher(`${this.url.replace(/\/$/, "")}/rest/v1/${path}`, {
      ...init,
      cache: "no-store",
      headers: {
        apikey: this.key,
        Authorization: `Bearer ${this.key}`,
        "Content-Type": "application/json",
        Prefer: "return=representation",
        ...(init.headers ?? {}),
      },
    });
    if (!res.ok) {
      // Don't echo the response body: it can contain submitted personal data.
      throw new Error(`Database request failed (${res.status}) on ${path.split("?")[0]}`);
    }
    return (await res.json()) as T;
  }

  private async events(refs: string[]): Promise<EventRow[]> {
    if (refs.length === 0) return [];
    const list = refs.map((r) => `"${r}"`).join(",");
    return this.call<EventRow[]>(`enquiry_events?enquiry_ref=in.(${encodeURIComponent(list)})&order=created_at.asc`);
  }

  async create(input: EnquiryInput, now = new Date()): Promise<Enquiry> {
    const { consent: _consent, ...rest } = input;
    void _consent;
    const row = await this.call<Row>("rpc/create_enquiry", {
      method: "POST",
      body: JSON.stringify({ p: { ...rest, consentVersion: CONSENT_VERSION }, p_now: now.toISOString() }),
    });
    return toEnquiry(row, await this.events([row.ref]));
  }

  async list(filter?: { status?: EnquiryStatus | "all" }): Promise<Enquiry[]> {
    const status = filter?.status && filter.status !== "all" ? `&status=eq.${encodeURIComponent(filter.status)}` : "";
    const rows = await this.call<Row[]>(`enquiries?select=*&order=created_at.desc&limit=500${status}`);
    const events = await this.events(rows.map((r) => r.ref));
    return rows.map((r) => toEnquiry(r, events));
  }

  async get(ref: string): Promise<Enquiry | undefined> {
    const rows = await this.call<Row[]>(`enquiries?select=*&ref=eq.${encodeURIComponent(ref)}`);
    if (!rows[0]) return undefined;
    return toEnquiry(rows[0], await this.events([ref]));
  }

  private async addEvent(ref: string, e: Partial<EventRow> & Pick<EventRow, "kind" | "actor" | "body">) {
    await this.call(`enquiry_events`, { method: "POST", body: JSON.stringify({ enquiry_ref: ref, ...e }) });
  }

  private async mustGet(ref: string): Promise<Enquiry> {
    const e = await this.get(ref);
    if (!e) throw new Error(`Unknown enquiry ${ref}`);
    return e;
  }

  async setStatus(ref: string, status: EnquiryStatus, actor: string): Promise<Enquiry> {
    const before = await this.mustGet(ref);
    if (before.status === status) return before;
    await this.call(`enquiries?ref=eq.${encodeURIComponent(ref)}`, { method: "PATCH", body: JSON.stringify({ status }) });
    await this.addEvent(ref, { kind: "audit", actor, body: `Status changed from ${before.status} to ${status}` });
    return this.mustGet(ref);
  }

  async addNote(ref: string, body: string, author: string): Promise<Enquiry> {
    const text = body.trim().slice(0, 2000);
    if (!text) throw new Error("Note is empty");
    await this.mustGet(ref);
    await this.addEvent(ref, { kind: "note", actor: author, body: text });
    await this.addEvent(ref, { kind: "audit", actor: author, body: "Added internal note" });
    return this.mustGet(ref);
  }

  async addCommunication(ref: string, c: Omit<Communication, "id" | "createdAt">, actor: string): Promise<Enquiry> {
    await this.mustGet(ref);
    await this.addEvent(ref, { kind: "communication", actor, body: c.summary.trim().slice(0, 1000), channel: c.channel, direction: c.direction });
    await this.addEvent(ref, { kind: "audit", actor, body: `Logged ${c.direction === "in" ? "incoming" : "outgoing"} ${c.channel}` });
    return this.mustGet(ref);
  }
}
