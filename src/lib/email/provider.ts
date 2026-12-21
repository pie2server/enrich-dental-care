import "server-only";
import nodemailer from "nodemailer";
import { readEmailConfig } from "./config";

export type EmailMessage = { subject: string; text: string; replyTo?: string };

/** Implement this to use something other than SMTP, then return it from getEmailProvider. */
export interface EmailProvider {
  send(message: EmailMessage): Promise<void>;
  /** Connects and signs in without sending anything. */
  verify(): Promise<unknown>;
}

/** Returns null when email is not configured, so callers can say so instead of losing enquiries. */
export function getEmailProvider(): EmailProvider | null {
  const { config } = readEmailConfig(process.env);
  if (!config) return null;

  const { SMTP_HOST: host, SMTP_PORT: port, SMTP_USER: user, SMTP_PASSWORD: pass, EMAIL_FROM: from, APPOINTMENT_EMAIL_TO: to } = config;
  const transport = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    // Never send a password over an unencrypted connection.
    requireTLS: port === 587 || Boolean(user),
    auth: user ? { user, pass } : undefined,
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 15_000,
  });

  return {
    async send(message) {
      await transport.sendMail({ from, to, ...message });
    },
    verify: () => transport.verify(),
  };
}

/** A short code such as EAUTH. Full messages can contain addresses. */
export const emailErrorCode = (error: unknown) => (error instanceof Error && "code" in error ? String(error.code) : "unknown error");
