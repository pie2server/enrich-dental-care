# Component research

Searched on 20 December 2026. **Recommendation: add no third-party components or packages.** The site already covers each pattern, and the closest matches would add code or clash with the design. No code was copied.

"Declared" means the licence shown on the component's own page. "Repository" means a matching GitHub project also carries it. Component source code was not opened or reviewed.

## 3D

| Candidate                                                                                                                                                 | Licence                                                            | Verdict                                                               |
| --------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------ | --------------------------------------------------------------------- |
| [three.js](https://github.com/mrdoob/three.js), [React Three Fiber](https://github.com/pmndrs/react-three-fiber), [drei](https://github.com/pmndrs/drei)  | MIT, repository                                                    | **In use. Keep**                                                      |
| [model-viewer](https://github.com/google/model-viewer)                                                                                                    | Apache-2.0, repository                                             | Not needed: would be a second 3D runtime                              |
| [Tesseract](https://21st.dev/@ln-dev7/components/tesseract)                                                                                               | MIT, declared and [repository](https://github.com/ln-dev7/threecn) | No: abstract shape                                                    |
| [Prism Hero](https://21st.dev/@bevelui/components/prism-hero)                                                                                             | MIT, declared                                                      | No: dark crystal look. Text behind the object is an idea worth noting |
| [Robot Hero](https://21st.dev/@alexperezcedeno/components/robot-hero), [Interactive 3D Hero](https://21st.dev/@wrapcoders/components/interactive-3d-hero) | Not checked                                                        | No: wrong subject and style                                           |

No dental model turned up in these searches. The site's own Blender models avoid the question of model licences.

## Hero

| Candidate                                                                       | Licence                           | Verdict                                                                          |
| ------------------------------------------------------------------------------- | --------------------------------- | -------------------------------------------------------------------------------- |
| [Editorial Hero](https://21st.dev/@felipemenezes098/components/hero-05)         | MIT, declared. Upstream not found | Good reference: offset headline, generous space. Simple enough to write directly |
| [Editorial Image Hero](https://21st.dev/@felipemenezes098/components/hero-07)   | Not checked                       | Reference for when real clinic photographs arrive                                |
| [Editorial Collage Hero](https://21st.dev/@felipemenezes098/components/hero-04) | Not checked                       | No: two images compete with the 3D tooth                                         |

## Navigation

| Candidate                                                                                           | Licence                                                                                                                   | Verdict                                                        |
| --------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------- |
| shadcn Sheet                                                                                        | MIT, repository                                                                                                           | **In use. Keep**: keyboard and focus handling included         |
| shadcn Navigation Menu                                                                              | MIT, repository                                                                                                           | Not needed: six flat links, no submenus                        |
| [Immersive Full Screen Navigation](https://21st.dev/@hyperiux/components/immersive-full-screen-nav) | MIT, declared. The author's [component repository](https://github.com/Hyperiux-Immersion-Labs/hyperiux-components) is MIT | Good reference. The current phone menu already has this layout |
| [3D Fold Menu](https://21st.dev/@kedhareswer/components/folio-fold-menu)                            | MIT, declared                                                                                                             | No: motion gets in the way of finding a phone number           |

## Editorial sections

| Candidate                                                                               | Licence                                                                            | Verdict                                                         |
| --------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- | --------------------------------------------------------------- |
| [Editorial Service List](https://21st.dev/@ibrandify/components/editorial-service-list) | MIT, declared. Upstream not confirmed                                              | Same pattern as the existing treatment list                     |
| [Hover Image List](https://21st.dev/@educalvolpz/components/hover-image-list)           | MIT, declared                                                                      | Same, and hover does nothing on phones                          |
| shadcn Carousel                                                                         | MIT, repository. Uses [Embla](https://github.com/davidjerleke/embla-carousel), MIT | Not needed now. Revisit if the clinic supplies many photographs |
| [Opensource UI](https://github.com/bidyut10/opensourceui) staff and testimonial cards   | MIT, repository                                                                    | Possible later, once dentists and reviews are confirmed         |

## Licence rules if a component is adopted later

1. Read its source, its licence and its dependencies first. A declared licence is the publisher's claim.
2. Keep the copyright notice and add the item to `scripts/licenses.mjs`, which generates `THIRD_PARTY_LICENSES.md`.
3. Never reuse 21st.dev previews, demo images or videos. Its [terms](https://21st.dev/terms) keep those separate from the component licence.
4. No paid kits, GSAP Club or Spline.
