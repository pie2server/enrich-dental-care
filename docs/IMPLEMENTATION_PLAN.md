# Implementation plan

**Status: the design foundation is built and waiting for review at `/style-guide`.** It covers tokens, shared components, header and footer.

Done along the way: phone number in the desktop header, 44px footer links in two columns, the wider address heading. The 3D foundation is also built (see `3D_ASSETS.md`): Phase 3, plus the first row of Phase 1, where the hero's Book button is hidden on phones. Everything else below has not been started.

The style guide is temporary. It returns 404 once the real domain is set. To remove it, delete `src/app/style-guide` and its entry in `tests/e2e/site.spec.ts`.

The site was already built from the original specification before this audit. This plan refines it; it does not rebuild it. Screens were checked at 390 x 844 and 1440 x 900 on the homepage in desktop Chromium, not on a physical phone.

## Keep

The architecture, palette, typefaces, treatment list, booking form, 3D loading approach and all nine routes.

## Phase 1: phone experience (recommended first)

| Finding                                                                                                          | Change                                                                                                     |
| ---------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| The hero tooth is half hidden behind the action bar, and "Book an appointment" appears twice on the first screen | Hide the hero's Book button on phones, where the bar already has it, and fit the whole tooth above the bar |
| The homepage is 11.8 phone screens long. The address comes after eight other sections                            | Move the address and directions up, after "What happens when you get in touch"                             |
| "Studies in 3D" repeats the gallery                                                                              | Remove it from the homepage                                                                                |
| The fourth 3D tab, "Tooth alignment", is off screen with no hint                                                 | Show the four tabs as a two-by-two grid on phones                                                          |
| Footer links are 36px tall, and the footer fills 1.5 screens                                                     | 44px targets in two columns                                                                                |

Goal: about 10 screens, with every control at least 44px tall except links inside sentences.

## Phase 2: editorial finish

- Put the phone number in the desktop header. It is missing today.
- Widen narrow headings. "Opposite Mithra Hills Arch, Nizampet." breaks into four lines on a phone.

## Phase 3: more realistic 3D

- The enamel looks too smooth and even. Add fine surface variation and slight translucency at the edges, baked in Blender.
- Join the two separate shadows into one believable contact shadow.
- Replace the floating bubbles with a single champagne sphere. The current one renders nearly black.
- Limits: tooth model at most 250 KB (99 KB today), no new packages, mobile Lighthouse performance at least 90 (96 at the last check).

## Phase 4: clinic content and launch

Blocked until the clinic confirms its treatments, hours, dentists, photographs, reviews, email and domain. See `CONTENT_REQUIREMENTS.md`. A dentist should review the treatment guides and FAQs, and the clinic should approve the privacy policy. Until then, unknown facts stay hidden.

Also needed: a real inbox test, checks in Safari and on physical phones, and a git repository for the project.

## Checks after each phase

Lint, types, unit tests, the Playwright suite at all six widths with accessibility checks, and Lighthouse. Update tests where the homepage order changes.

## Decisions

1. **Which phases to build.** Recommended: 1, 2 and 3 together.
2. **Hero background.** Recommended: keep forest green. A white tooth stands out on green and would fade into ivory.
3. **Reviews in the menu.** Recommended: take Reviews out of the menu until real ones are confirmed. The page itself stays.
