import { z } from "zod";
import { treatments } from "@/config/treatments";

// Zod otherwise tests whether it may run generated code, which the security policy blocks and reports.
z.config({ jitless: true });

export const TIMES = {
  any: "Any time",
  morning: "Morning",
  afternoon: "Afternoon",
  evening: "Evening",
} as const;

export const NOT_SURE = "not-sure";
export const MESSAGE_MAX = 500;
const MAX_DAYS_AHEAD = 180;

/** Today's date at the clinic as YYYY-MM-DD, whatever the server or visitor's time zone. */
export const clinicDate = (daysAhead = 0, now = Date.now()) =>
  new Date(now + daysAhead * 86_400_000).toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" });

export const lastBookableDate = () => clinicDate(MAX_DAYS_AHEAD);

const isRealDate = (v: string) => {
  const d = new Date(`${v}T00:00:00Z`);
  return !Number.isNaN(d.getTime()) && d.toISOString().startsWith(v);
};

export const appointmentSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Enter your full name")
    .max(80, "Use 80 characters or fewer")
    .regex(/^[^\p{Cc}<>]*$/u, "Remove any special characters"),
  phone: z
    .string()
    .trim()
    .min(1, "Enter a phone number")
    .regex(/^\+?[\d\s()-]+$/, "Use digits only, with an optional + at the start")
    .refine((v) => {
      const digits = v.replace(/\D/g, "").length;
      return digits >= 10 && digits <= 15;
    }, "Enter a full phone number, for example 98765 43210"),
  email: z.union([z.literal(""), z.email("Enter a valid email, or leave this blank").max(254)]),
  treatment: z.enum([NOT_SURE, ...treatments.map((t) => t.slug)], "Choose an option"),
  date: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Choose a date")
    .refine(isRealDate, "Choose a valid date")
    .refine((v) => v >= clinicDate(), "Choose today or a later date")
    .refine((v) => v <= lastBookableDate(), "Choose a date within the next six months"),
  time: z.enum(Object.keys(TIMES) as [keyof typeof TIMES, ...(keyof typeof TIMES)[]], "Choose a time"),
  message: z.string().trim().max(MESSAGE_MAX, `Use ${MESSAGE_MAX} characters or fewer`),
  /** Honeypot. People never see this field, so any value means a bot. */
  website: z.string().max(200),
});

export type AppointmentRequest = z.infer<typeof appointmentSchema>;
