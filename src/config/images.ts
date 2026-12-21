import type { StaticImageData } from "next/image";
import type { Treatment } from "@/types/clinic";
import arch from "../../public/images/still-arch.webp";
import crown from "../../public/images/still-crown.webp";
import glass from "../../public/images/still-glass.webp";
import implant from "../../public/images/still-implant.webp";
import macro from "../../public/images/still-macro.webp";
import portrait from "../../public/images/still-portrait.webp";
import roomAbove from "../../public/images/stock/room-above.webp";
import roomChair from "../../public/images/stock/room-chair.webp";
import roomInstruments from "../../public/images/stock/room-instruments.webp";
import section from "../../public/images/still-section.webp";

/** Original 3D studio renders (assets/blender). They are illustrations, not photographs of the clinic. */
export const stills: Record<Treatment["image"], { src: StaticImageData; alt: string; caption: string; focus?: string }> = {
  macro: { src: macro, alt: "3D illustration of the chewing surface of a molar", caption: "The chewing surface of a molar" },
  implant: { src: implant, alt: "3D illustration of a dental implant in three parts: screw, connector and crown", caption: "The three parts of a dental implant" },
  arch: { src: arch, alt: "3D illustration of a row of upper front teeth on a dark green background", caption: "The upper front teeth" },
  crown: { src: crown, alt: "3D illustration of a dental crown above a prepared tooth", caption: "A crown above a prepared tooth", focus: "50% 22%" },
  section: { src: section, alt: "3D illustration of a molar cut in half to show enamel, dentin and pulp", caption: "Inside a molar" },
  glass: { src: glass, alt: "3D still life of glass, ceramic and brass spheres", caption: "Glass, ceramic and brass" },
  portrait: { src: portrait, alt: "3D illustration of a molar on a dark green plinth", caption: "A molar, crown to root" },
};

/** Temporary. CC0 stock photographs by Daniel Frank, not of this clinic. Always show them with a label that says so. */
export const stockPhotos = [
  { src: roomChair, alt: "Stock photograph of a dental chair in a white treatment room", caption: "Treatment chair" },
  { src: roomInstruments, alt: "Stock photograph of dental handpieces beside a treatment chair", caption: "Handpieces", focus: "0% 50%" },
  { src: roomAbove, alt: "Stock photograph of a dental chair and instrument tray from above", caption: "Chair and tray" },
];
