# Final audit

21 December 2026. Checks ran on the production build and on the Docker image, built with a stand-in domain and a local test mail server.

**Verdict:** the code is ready to deploy. The launch still needs a domain, a server, an email account and the clinic's details (see "Not ready yet").

## Results

| #   | Area                   | Result                                                                   | How it was checked                                                                                 |
| --- | ---------------------- | ------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------- |
| 1   | Production build       | Pass                                                                     | `npm run build`, and the Docker image: 77 MB, runs as a non-root user, health check passes         |
| 2   | TypeScript             | Pass                                                                     | `npm run typecheck`                                                                                |
| 3   | ESLint                 | Pass, no warnings                                                        | `npm run lint`                                                                                     |
| 4   | Tests                  | Pass                                                                     | 19 unit tests, 78 browser tests                                                                    |
| 5   | Form validation        | Pass                                                                     | Browser and server, including Indian-script names, impossible dates and line breaks in names       |
| 6   | Appointment submission | Pass with a test mail server. **Real inbox not tested**                  | Valid, invalid, duplicate, failed, offline and not configured                                      |
| 7   | Routes                 | Pass                                                                     | 16 pages return 200, unknown addresses return 404                                                  |
| 8   | Links                  | Pass                                                                     | 43 internal links, the phone link and the Google Maps link                                         |
| 9   | Responsive layout      | Pass                                                                     | 16 pages at 375, 390, 768, 1024, 1440 and 1920px, plus 320px and 200% browser text                 |
| 10  | WebGL fallbacks        | Pass                                                                     | WebGL off, model missing, context lost, slow device, reduced motion, no JavaScript                 |
| 11  | 3D assets              | Pass                                                                     | All five models load. Largest is 200 KB                                                            |
| 12  | Accessibility          | No automated issues                                                      | axe (WCAG 2.2 AA rules) on 16 pages at 3 widths, plus keyboard tests of the menu, gallery and form |
| 13  | SEO metadata           | Pass                                                                     | Unique title and description, one h1, canonical link and share image on each page                  |
| 14  | Structured data        | Valid JSON, confirmed facts only. **Google's Rich Results Test not run** | `Dentist` on every page, `BreadcrumbList` on guides. No ratings, hours or reviews                  |
| 15  | Sitemap                | Pass                                                                     | 7 pages. Unconfirmed treatments and the empty reviews page are left out                            |
| 16  | robots.txt             | Pass                                                                     | Allows crawling only once a real https domain is set                                               |
| 17  | Images                 | Pass                                                                     | Served as AVIF, none over 150 KB                                                                   |
| 18  | Performance            | Pass                                                                     | Lighthouse, below                                                                                  |
| 19  | Security               | Pass with notes, below                                                   |                                                                                                    |
| 20  | Licences               | Pass with notes, below                                                   | `npm run licenses`, 631 packages                                                                   |

## Performance

Lighthouse lab runs on one Mac, nine pages, mobile and desktop.

| Measure                       | Result                                                                                        |
| ----------------------------- | --------------------------------------------------------------------------------------------- |
| Performance                   | 99 to 100                                                                                     |
| Accessibility, best practices | 100                                                                                           |
| SEO                           | 100, except 69 on treatment guides and 66 on reviews, which are hidden from search on purpose |
| Largest Contentful Paint      | 2.1 s or less on mobile, 0.5 s or less on desktop                                             |
| Layout shift                  | 0                                                                                             |
| Total blocking time           | 100 ms or less                                                                                |

The live 3D hero ran at 60 frames a second in Chromium, and draws nothing at rest. Lab numbers are not field numbers: check Search Console's Core Web Vitals after launch.

## Defects found and fixed in this audit

| Defect                                                                    | Fix                                              |
| ------------------------------------------------------------------------- | ------------------------------------------------ |
| Pages scrolled 16px sideways at 320px                                     | Narrower buttons in the bottom bar               |
| Contact page main content painted at 3.4 s on mobile                      | Page titles no longer start invisible. Now 0.8 s |
| Booking page broke the security policy once per visit (blocked, harmless) | Turned off Zod's generated code                  |
| An oversized form request was read into memory before being refused       | Refused by its declared size first               |

## Security

- `npm audit`: 0 known vulnerabilities. No secrets in the source, browser files or Docker image.
- Security headers are set, including a content security policy, HSTS and frame blocking.
- The form refuses other websites, oversized requests and more than five tries in ten minutes, has a hidden trap field, and logs no patient details.
- Email credentials stay on the server, and are sent only over an encrypted connection.

Accepted limits:

- The policy allows inline scripts, because static Next.js pages need them.
- Request limits and the duplicate check live in memory. Run one copy of the server.
- The proxy must set `X-Real-IP` and the body size limit, as in `DEPLOYMENT.md`.

Not done: a penetration test, and a scan of the Docker base image.

## Licences

All 631 packages allow commercial use. Details are in `THIRD_PARTY_LICENSES.md`.

- MIT, Apache, ISC, BSD and similar: the large majority.
- LGPL-3.0 (14 entries): image processing on the server, used unmodified. Keep its licence files if you pass the Docker image to someone else.
- MPL-2.0 (26 entries): build and test tools, not sent to visitors.
- `webgl-constants` declares no licence in its package file. Its licence file is MIT.
- The models are original. The three temporary photographs are CC0, as recorded by Openverse. StockSnap's own page could not be opened to double-check.

This is a technical check, not legal advice.

## Not ready yet

Needed to launch:

- [ ] Its own Git repository. The project sits untracked inside a repository covering the whole home folder, so there is no history to go back to, and a careless commit there could include private files such as SSH keys
- [ ] Domain name and server
- [ ] Email account settings, then a real test request
- [ ] Clinic confirms the phone number and address

Needed from the clinic. The site hides these or says "please call":

- [ ] Opening hours
- [ ] Dentists: names, roles, qualifications, registration numbers, photographs
- [ ] Which of the eight treatments it offers. Guides stay out of search engines until then
- [ ] Photographs of the clinic. The homepage shows labelled stock photographs for now
- [ ] Reviews, with permission
- [ ] Equipment, email address and social links, if wanted

Needs review by the clinic:

- [ ] A dentist reads the treatment guides and questions
- [ ] The three principles on the About page, which are draft wording
- [ ] The privacy policy, ideally with legal advice

## Not tested

- Physical phones and tablets, and the real Safari app. WebKit, its engine, was tested.
- Screen readers. Automated checks and keyboard use only.
- Delivery to a real inbox, and spam filtering.
- HTTPS, the proxy and a live server.
- Heavy traffic.
