import { z } from "zod";

const address = z.string().regex(/^[^\r\n]*\S+@\S+$/);

const schema = z
  .object({
    SMTP_HOST: z.string().min(1),
    SMTP_PORT: z.coerce.number().int().min(1).max(65535).default(587),
    SMTP_USER: z.string().optional(),
    SMTP_PASSWORD: z.string().optional(),
    EMAIL_FROM: address,
    APPOINTMENT_EMAIL_TO: address,
  })
  .refine((c) => !c.SMTP_USER || c.SMTP_PASSWORD, { path: ["SMTP_PASSWORD"] });

export type EmailConfig = z.infer<typeof schema>;

/** Checks the email settings. `problems` holds setting names only, never their values, so it is safe to log. */
export function readEmailConfig(env: Record<string, string | undefined>): { config: EmailConfig; problems: [] } | { config: null; problems: string[] } {
  // An empty line in .env means "not set".
  const set = Object.fromEntries(Object.entries(env).filter(([, value]) => value));
  const { data, error } = schema.safeParse(set);
  return data ? { config: data, problems: [] } : { config: null, problems: [...new Set(error.issues.map((i) => String(i.path[0])))] };
}
