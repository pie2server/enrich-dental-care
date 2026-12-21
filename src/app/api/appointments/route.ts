import { clinic } from "@/config/clinic";
import { getTreatment } from "@/config/treatments";
import { emailErrorCode, getEmailProvider } from "@/lib/email/provider";
import { allowRequest } from "@/lib/rate-limit";
import { sendOnce } from "@/lib/send-once";
import { appointmentSchema, TIMES, type AppointmentRequest } from "@/schemas/appointment";

const MAX_BODY = 10_000;

const fail = (status: number, error: string, fields?: Record<string, string[] | undefined>) =>
  Response.json({ error, fields }, { status });

const asText = (a: AppointmentRequest) =>
  [
    "New appointment request from the website. It is not confirmed until you contact the patient.",
    "",
    `Full name: ${a.name}`,
    `Phone: ${a.phone}`,
    `Email: ${a.email || "Not given"}`,
    `Treatment: ${getTreatment(a.treatment)?.name ?? "Not sure yet"}`,
    `Preferred date: ${a.date}`,
    `Preferred time: ${TIMES[a.time]}`,
    "",
    "Message:",
    a.message || "None",
  ].join("\n");

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  if (origin && (!URL.canParse(origin) || new URL(origin).host !== host)) return fail(403, "This request came from another website.");

  // The reverse proxy must overwrite X-Real-IP, see docs/DEPLOYMENT.md
  const client = request.headers.get("x-real-ip") ?? "unknown";
  if (!allowRequest(client)) return fail(429, `Too many requests. Please wait a few minutes or call ${clinic.phone.display}.`);

  // Refuse by declared size before reading. The proxy limit in docs/DEPLOYMENT.md covers requests that do not declare one.
  if (Number(request.headers.get("content-length")) > MAX_BODY) return fail(413, "That message is too long.");
  const raw = await request.text();
  if (raw.length > MAX_BODY) return fail(413, "That message is too long.");

  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return fail(400, "We could not read that request.");
  }

  const parsed = appointmentSchema.safeParse(body);
  if (!parsed.success) return fail(422, "Please check the highlighted fields.", parsed.error.flatten().fieldErrors);

  // Look successful to bots so they do not adapt.
  if (parsed.data.website) return Response.json({ ok: true });

  const email = getEmailProvider();
  if (!email) return fail(503, `Online requests are not available right now. Please call ${clinic.phone.display}.`);

  try {
    const text = asText(parsed.data);
    // The same number typed with or without spaces is still the same request.
    await sendOnce(asText({ ...parsed.data, phone: parsed.data.phone.replace(/\D/g, "").slice(-10) }), () => email.send({ subject: "New appointment request", text, replyTo: parsed.data.email || undefined }));
  } catch (error) {
    // Log the failure only, never the patient's details.
    console.error("Appointment email failed:", emailErrorCode(error));
    return fail(502, `Your request was not sent. Please try again or call ${clinic.phone.display}.`);
  }
  return Response.json({ ok: true });
}
