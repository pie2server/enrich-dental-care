# Content needed from the clinic

The site hides anything unconfirmed. Nothing below has been guessed.

| Needed                                                           | Where it goes                        | What visitors see now                                                                                                                         |
| ---------------------------------------------------------------- | ------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------- |
| Confirm phone 063006 17213 and the address                       | `src/config/clinic.ts`               | Shown as supplied                                                                                                                             |
| Opening hours                                                    | `openingHours`                       | "Please call to check today's hours"                                                                                                          |
| Email                                                            | `email`                              | Hidden                                                                                                                                        |
| Social media links                                               | `social`                             | Hidden                                                                                                                                        |
| Dentists: name, role, qualifications, registration number, photo | `dentists`                           | Section hidden                                                                                                                                |
| Equipment in use                                                 | `technology`                         | Section hidden                                                                                                                                |
| Reviews, with each patient's permission                          | `testimonials`                       | Homepage section and menu link hidden. The reviews page links to Google Maps                                                                  |
| Photographs of the clinic, with consent from anyone shown        | `photos`                             | Homepage: three CC0 stock photographs, labelled as not this clinic. Replaced once three photographs are added. Gallery page: 3D illustrations |
| Which treatments are offered                                     | `confirmed: true` in `treatments.ts` | General guides with a "call to check" notice, hidden from search engines                                                                      |

## Before launch

- A dentist at the clinic should review the treatment guides and FAQs.
- The clinic should approve its three principles on the About page. They are draft wording in `src/app/about/page.tsx`.
- The clinic should review the privacy policy, ideally with legal advice on India's data protection law.
- The clinic should agree who checks the inbox and how quickly they reply.
