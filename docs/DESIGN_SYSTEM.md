# Design system

Direction: an ivory page, forest green for weight, muted sage for calm, champagne as a fine detail. Large serif headlines, few elements, one realistic 3D object at a time.

Status: the tokens below are live in `src/app/globals.css`. See them together at `/style-guide` (temporary). Further changes are in `IMPLEMENTATION_PLAN.md`.

## Colour

| Token                    | Value   | Use                          |
| ------------------------ | ------- | ---------------------------- |
| `background` (ivory)     | #F7F7F2 | Page                         |
| `primary` (forest green) | #174C43 | Hero, buttons, links         |
| `primary-deep`           | #0F362F | Footer, button hover         |
| `secondary` (muted sage) | #DCE9E3 | Tinted sections              |
| `brass` (champagne)      | #B99B70 | Rules, underlines, logo mark |
| `foreground`             | #252D2A | Text                         |
| `muted-foreground`       | #53605B | Supporting text              |
| `card`                   | #FFFFFF | Form fields, dialogs         |
| `input`                  | #84918B | Form field borders           |
| `destructive`            | #A3291F | Errors                       |

Contrast, calculated with the WCAG formula. Body text needs 4.5, large text and control borders need 3.

| Pair                            | Ratio       | Verdict                               |
| ------------------------------- | ----------- | ------------------------------------- |
| Text on ivory / sage            | 13.1 / 11.3 | Pass                                  |
| Supporting text on ivory / sage | 6.1 / 5.3   | Pass                                  |
| Green on ivory / sage           | 9.1 / 7.8   | Pass                                  |
| Ivory on deep green             | 12.3        | Pass                                  |
| Error on ivory                  | 6.8         | Pass                                  |
| Field border on ivory           | 3.05        | Pass, with no room to go lighter      |
| Champagne on green              | 3.7         | Large text only                       |
| Champagne on deep green         | 5.0         | Pass                                  |
| **Champagne on ivory**          | **2.5**     | **Fail. Decoration only, never text** |

## Type

DM Serif Display for headings, DM Sans for everything else. Sentence case, except the two main buttons: "Book an Appointment" and "Explore Treatments".

| Role            | Size                          |
| --------------- | ----------------------------- |
| Hero headline   | 48 to 108px, line height 1.02 |
| Page title      | 44 to 84px, line height 1.02  |
| Section heading | 34 to 56px, line height 1.08  |
| Lead text       | 18 to 20px                    |
| Body            | 16px                          |

DM Serif Display has one weight, so hierarchy comes from size and space, not bold.

## Space and layout

- Page width 84rem, with 20px side margins on phones and 40px from 768px.
- Sections have 80px of vertical space on phones and 128px from 768px.
- Corners 4 to 12px. Lists use hairline rules, not cards.
- Tap targets: 44px is the goal. Links inside sentences are exempt.

## Breakpoints

Tailwind's own: 640, 768, 1024 and 1280px. The full menu appears at 1024px, the header phone number at 1280px.

## Surfaces

`tone-ivory`, `tone-sage`, `tone-surface`, `tone-green` and `tone-deep` set a background with matching text, supporting text and rules. Use them instead of choosing text colours by hand.

Custom type styles are classes such as `type-display`, not `text-*` utilities: `cn()` mistakes those for colours and drops them.

## Components

| Component                                           | File in `src/components`    | Use                                                                        |
| --------------------------------------------------- | --------------------------- | -------------------------------------------------------------------------- |
| Container                                           | `layout/container`          | Page width and margins                                                     |
| Section, SplitSection                               | `sections/section`          | Bands in four tones. Split puts the heading on the left                    |
| SectionHeading                                      | `sections/section-heading`  | Heading, optional lead and action                                          |
| Button                                              | `ui/button`                 | Primary `default`, secondary `outline`. On green: `light`, `outline-light` |
| Card                                                | `ui/card`                   | `surface`, `tinted`, `outline`, `green`                                    |
| ServiceCard                                         | `treatments/service-card`   | A treatment guide with its image. For small sets                           |
| TreatmentList                                       | `treatments/treatment-list` | The full list, as large serif rows                                         |
| ImageContainer                                      | `ui/image-container`        | Portrait, landscape or wide, with optional caption                         |
| CtaSection                                          | `sections/cta-section`      | Green call to action with image                                            |
| Logo, SiteHeader, DesktopNav, MobileNav, SiteFooter | `layout/`                   | Site frame                                                                 |

One filled button per group, the other outlined. Forms use visible labels, with errors beside the field and in a summary. 3D shows a still image first, then the live model when the device can cope.

## Motion

One curve (`--ease-out-soft`) and four speeds: 200ms for presses and closing, 300ms for hover, 400 to 450ms for panels and slides, 700ms for content arriving. Large pictures pull back over 1.4s.

Content rises 20px once. Images drift slightly on scroll. Anything else needs a reason.

Nothing draws while the page is at rest. The hero slows to a stop five seconds after the last pointer move or scroll, and smooth scrolling runs only during a scroll. Reduced-motion settings are respected.

## 3D direction

Glazed porcelain enamel, warmer roots, soft studio light, a believable contact shadow. One hero object. No neon, no glass panels, no cartoon teeth.

## Avoid

- Invented proof: patient counts, badges, ratings, awards, dentist credentials.
- Stock blue or teal "medical" palettes, purple gradients, glows.
- Card grids with an icon on every card.
- Champagne text on ivory.
- Content that only appears on hover.
- More than one WebGL object in view.
- Before-and-after images without clinic proof and patient consent.

## What UI UX Pro Max recommended

Version 2.15.0, run with its own `search.py --design-system` workflow.

| Run                                          | Result                                                                         | Decision                                                                          |
| -------------------------------------------- | ------------------------------------------------------------------------------ | --------------------------------------------------------------------------------- |
| "dental clinic premium healthcare editorial" | Cyan #0891B2, Atkinson Hyperlegible                                            | Rejected: conflicts with the brief                                                |
| "luxury wellness clinic editorial"           | Claymorphism, teal and orange, Varela Round                                    | Rejected: its own notes list it for children's and casual products                |
| Landing pattern                              | Security badges, logos, statistics                                             | Rejected: the clinic has supplied no such proof                                   |
| Style search                                 | Exaggerated minimalism                                                         | Used in part: oversized type and generous space, without the black and 900 weight |
| Editorial type search                        | Playfair Display or Cormorant pairings                                         | Confirms serif plus sans. DM Serif Display stays, as briefed                      |
| Colour search                                | No forest green, sage and champagne match                                      | The brief's palette was validated by contrast instead                             |
| UX rules                                     | 4.5:1 contrast, 44px targets, visible focus, reduced motion, balanced headings | Adopted                                                                           |

The first run is saved in `design-system/enrich-dental-care/MASTER.md`. This file is the source of truth.
