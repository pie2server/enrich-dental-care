/** Reports at startup whether appointment emails can be sent, so a mistake shows before a patient finds it. */
export async function register() {
  if (process.env.NEXT_RUNTIME !== "nodejs") return;
  const { readEmailConfig } = await import("@/lib/email/config");
  const { emailErrorCode, getEmailProvider } = await import("@/lib/email/provider");

  const { problems } = readEmailConfig(process.env);
  if (problems.length) {
    console.warn(`Appointment email: OFF. The booking page shows the phone number instead of the form. Missing or invalid: ${problems.join(", ")}. See .env.example.`);
    return;
  }
  // Not awaited: a slow mail server must not hold up the site.
  getEmailProvider()
    ?.verify()
    .then(
      () => console.log("Appointment email: ready."),
      (error) => console.error(`Appointment email: settings are present but the mail server check failed (${emailErrorCode(error)}).`),
    );
}
