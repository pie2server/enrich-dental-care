# Deployment

## Steps

1. Point the domain at a server with Docker, or Node.js 22 or newer.
2. Copy the project to the server. Copy `.env.example` to `.env` and fill it in.
3. Build with the real https address (see Docker below). The address is fixed at build time, so changing it means building again.
4. Start it, then read the log. It should say `Appointment email: ready.`
5. Set up the reverse proxy and HTTPS.
6. Work through "After going live".

To update: build again, then remove the old container and start a new one. To go back, start the previous image, so give each build its own tag, such as `enrich-dental-care:2026-12-21`.

## Settings

Copy `.env.example` and fill it in. `NEXT_PUBLIC_SITE_URL` is read when building, the email settings when running.
Without email settings the booking page shows the phone number instead of the form, so no request is lost.

### Appointment email

Any mail service that offers SMTP works (the clinic's own mailbox host, Google Workspace, Zoho, Brevo and so on). To change service, change the settings.

| Setting                | What to enter                                                     |
| ---------------------- | ----------------------------------------------------------------- |
| `SMTP_HOST`            | Mail server name from your provider                               |
| `SMTP_PORT`            | 587 or 465. 587 if left empty                                     |
| `SMTP_USER`            | Sign-in name                                                      |
| `SMTP_PASSWORD`        | Password. Many providers need an app password, not your usual one |
| `EMAIL_FROM`           | An address your provider lets you send from                       |
| `APPOINTMENT_EMAIL_TO` | The clinic inbox that receives requests                           |

Keep them in `.env` on the server, which git ignores. None of them reach the browser. Do not give any of them a `NEXT_PUBLIC_` name.

The server checks them when it starts and writes one line to its log: `ready`, `OFF` with the names of missing settings, or `failed` with a code (`EAUTH` means the user or password was refused, `ECONNECTION`, `ESOCKET` or `ETIMEDOUT` mean the server could not be reached).

## Docker

```bash
docker build -t enrich-dental-care --build-arg NEXT_PUBLIC_SITE_URL=https://your-domain .
docker run -d --restart unless-stopped --env-file .env -p 127.0.0.1:3000:3000 enrich-dental-care
```

The build needs internet access to download packages and fonts.

## Without Docker

```bash
npm ci && npm run build
cp -R public .next/standalone/ && cp -R .next/static .next/standalone/.next/
PORT=3000 HOSTNAME=127.0.0.1 node --env-file=.env .next/standalone/server.js
```

## Reverse proxy

Put nginx or similar in front for HTTPS. It must set these headers itself, because the form's rate limit and origin check use them.

```nginx
location / {
  proxy_pass http://127.0.0.1:3000;
  proxy_set_header Host $host;
  proxy_set_header X-Forwarded-Host $host;
  proxy_set_header X-Forwarded-Proto $scheme;
  proxy_set_header X-Real-IP $remote_addr;
  client_max_body_size 32k;
}
```

Without `X-Real-IP`, all visitors share one limit of five requests per ten minutes.
Limits and the duplicate check are kept in memory, so run one instance or move them to shared storage.

## Monitoring

The container reports its own health. An outside uptime check on the home page is enough. Look for `Appointment email failed` in the log, because it means a patient's request did not arrive.

## After going live

1. Send a test request and check that it reaches the clinic's inbox, not spam. Set up SPF and DKIM for the sending domain.
2. Check that `/robots.txt` allows crawling, then submit `/sitemap.xml` in Google Search Console.
3. Make sure the name, address and phone match the clinic's Google Business Profile.
