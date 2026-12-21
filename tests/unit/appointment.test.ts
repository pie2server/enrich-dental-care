import { beforeEach, describe, expect, it, vi } from "vitest";
import { readEmailConfig } from "@/lib/email/config";
import { appointmentSchema, clinicDate, type AppointmentRequest } from "@/schemas/appointment";

const send = vi.fn();
let configured = true;
vi.mock("@/lib/email/provider", () => ({ getEmailProvider: () => (configured ? { send } : null), emailErrorCode: () => "ECONNECTION" }));

const { POST } = await import("@/app/api/appointments/route");

let valid: AppointmentRequest = { name: "Test Patient", phone: "98765 43210", email: "", treatment: "not-sure", date: clinicDate(3), time: "morning", message: "", website: "" };

let client = 0;
const post = (body: unknown, headers: Record<string, string> = {}) =>
  POST(new Request("http://clinic.test/api/appointments", { method: "POST", body: typeof body === "string" ? body : JSON.stringify(body), headers: { host: "clinic.test", "x-real-ip": `10.0.0.${client}`, ...headers } }));

beforeEach(() => {
  client++;
  // Each test sends its own request, so the duplicate check does not join them up.
  valid = { ...valid, message: `Test ${client}` };
  configured = true;
  send.mockReset().mockResolvedValue(undefined);
});

describe("appointment schema", () => {
  const ok = (change: Partial<Record<keyof AppointmentRequest, unknown>>) => appointmentSchema.safeParse({ ...valid, ...change }).success;

  it("accepts common ways of writing a phone number", () => {
    for (const phone of ["9876543210", "098765 43210", "+91 98765-43210", "(040) 2345 6789"]) expect(ok({ phone })).toBe(true);
  });
  it("rejects incomplete or invalid phone numbers", () => {
    for (const phone of ["", "12345", "98765abcde", "1234567890123456"]) expect(ok({ phone })).toBe(false);
  });
  it("accepts names in Indian scripts", () => {
    for (const name of ["రవి కుమార్", "रवि", "O'Neil-Rao"]) expect(ok({ name })).toBe(true);
  });
  it("rejects line breaks and markup in names", () => {
    for (const name of ["A\r\nBcc: x@y.z", "<b>Ravi</b>"]) expect(ok({ name })).toBe(false);
  });
  it("accepts only real dates from today to six months ahead", () => {
    expect(ok({ date: clinicDate() })).toBe(true);
    for (const date of [clinicDate(-1), clinicDate(400), "2027-02-30", "soon"]) expect(ok({ date })).toBe(false);
  });
  it("uses the clinic's date, not UTC", () => {
    expect(clinicDate(0, Date.parse("2026-12-20T20:00:00Z"))).toBe("2026-12-21");
  });
  it("rejects unknown treatments and bad emails", () => {
    expect(ok({ treatment: "made-up" })).toBe(false);
    expect(ok({ email: "nope" })).toBe(false);
  });
});

describe("POST /api/appointments", () => {
  it("emails a valid request and says it is not confirmed", async () => {
    const res = await post({ ...valid, email: "patient@example.com" });
    expect(res.status).toBe(200);
    expect(send).toHaveBeenCalledOnce();
    expect(send.mock.calls[0][0]).toMatchObject({ replyTo: "patient@example.com" });
    expect(send.mock.calls[0][0].text).toContain("not confirmed");
  });
  it("returns field errors for invalid input", async () => {
    const res = await post({ ...valid, phone: "1" });
    expect(res.status).toBe(422);
    expect((await res.json()).fields.phone).toBeTruthy();
    expect(send).not.toHaveBeenCalled();
  });
  it("does not claim success when email is not configured", async () => {
    configured = false;
    expect((await post(valid)).status).toBe(503);
  });
  it("does not claim success when sending fails, and logs no patient details", async () => {
    const log = vi.spyOn(console, "error").mockImplementation(() => {});
    send.mockRejectedValue(new Error("connection refused"));
    expect((await post(valid)).status).toBe(502);
    expect(JSON.stringify(log.mock.calls)).not.toContain(valid.phone);
    log.mockRestore();
  });
  it("drops honeypot submissions without sending", async () => {
    expect((await post({ ...valid, website: "spam" })).status).toBe(200);
    expect(send).not.toHaveBeenCalled();
  });
  it("refuses other origins, bad JSON and huge bodies", async () => {
    expect((await post(valid, { origin: "https://evil.test" })).status).toBe(403);
    expect((await post("{")).status).toBe(400);
    expect((await post("x".repeat(20_000))).status).toBe(413);
  });
  it("emails a duplicate once, however the phone number is typed", async () => {
    const [a, b] = await Promise.all([post(valid), post(valid)]);
    const later = await post({ ...valid, phone: "+91 98765-43210" });
    expect([a.status, b.status, later.status]).toEqual([200, 200, 200]);
    expect(send).toHaveBeenCalledOnce();
  });
  it("sends again when any detail changes", async () => {
    await post(valid);
    await post({ ...valid, time: "evening" });
    await post({ ...valid, email: "patient@example.com" });
    expect(send).toHaveBeenCalledTimes(3);
  });
  it("reports failure to both of two simultaneous duplicates, then lets a retry through", async () => {
    const log = vi.spyOn(console, "error").mockImplementation(() => {});
    send.mockRejectedValueOnce(new Error("down"));
    expect((await Promise.all([post(valid), post(valid)])).map((r) => r.status)).toEqual([502, 502]);
    expect((await post(valid)).status).toBe(200);
    expect(send).toHaveBeenCalledTimes(2);
    log.mockRestore();
  });
  it("limits repeated requests from one client", async () => {
    const statuses = [];
    for (let i = 0; i < 6; i++) statuses.push((await post(valid)).status);
    expect(statuses).toEqual([200, 200, 200, 200, 200, 429]);
  });
});

describe("email settings", () => {
  const env = { SMTP_HOST: "mail.example.com", SMTP_PORT: "465", SMTP_USER: "u", SMTP_PASSWORD: "secret", EMAIL_FROM: "Clinic <site@example.com>", APPOINTMENT_EMAIL_TO: "clinic@example.com" };

  it("accepts complete settings and defaults the port", () => {
    expect(readEmailConfig(env).config?.SMTP_PORT).toBe(465);
    expect(readEmailConfig({ ...env, SMTP_PORT: "" }).config?.SMTP_PORT).toBe(587);
  });
  it("names what is missing or wrong without revealing values", () => {
    expect(readEmailConfig({}).problems).toEqual(["SMTP_HOST", "EMAIL_FROM", "APPOINTMENT_EMAIL_TO"]);
    expect(readEmailConfig({ ...env, SMTP_PASSWORD: "" }).problems).toEqual(["SMTP_PASSWORD"]);
    expect(readEmailConfig({ ...env, SMTP_PORT: "secret", EMAIL_FROM: "nope" }).problems).toEqual(["SMTP_PORT", "EMAIL_FROM"]);
  });
});
