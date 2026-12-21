import alignment from "../../../public/images/poster-alignment.webp";
import anatomy from "../../../public/images/poster-anatomy.webp";
import crown from "../../../public/images/poster-crown.webp";
import implant from "../../../public/images/poster-implant.webp";
import type { ModelId } from "@/types/clinic";
import type { CameraConfig } from "./cameras";

export type Vec3 = [number, number, number];

type ModelInfo = {
  tab: string;
  title: string;
  text: string;
  parts: { name: string; text: string }[];
  slider: { label: string; from: string; to: string };
  initial: number;
  poster: typeof anatomy;
  alt: string;
  camera: CameraConfig;
  turn: number;
};

// Camera values match assets/blender/build.py, so each still lines up with its live scene.
export const models: Record<ModelId, ModelInfo> = {
  anatomy: {
    tab: "Inside a tooth",
    title: "Three layers, one tooth",
    text: "Cut a molar in half and you can see why a small cavity matters. Decay that gets through the hard outer layer is much closer to the nerve.",
    parts: [
      { name: "Enamel", text: "The hard outer layer you can see." },
      { name: "Dentin", text: "Softer, and sensitive when exposed." },
      { name: "Pulp", text: "The nerve and blood supply." },
    ],
    slider: { label: "Separate the layers", from: "Together", to: "Apart" },
    initial: 0,
    poster: anatomy,
    alt: "3D illustration of a molar cut in half, with white enamel, tan dentin and red pulp",
    camera: { position: [1.6, 1.9, 9], target: [0, -0.35, 0], lens: 70 },
    turn: 0.5,
  },
  implant: {
    tab: "Dental implant",
    title: "A root, a connector and a crown",
    text: "An implant replaces a tooth from the root up. The post sits in the jawbone, so only the crown shows once treatment is complete.",
    parts: [
      { name: "Implant post", text: "Titanium, placed in the jawbone." },
      { name: "Abutment", text: "Joins the post to the crown." },
      { name: "Crown", text: "The part that looks like a tooth." },
    ],
    slider: { label: "Separate the parts", from: "Together", to: "Apart" },
    initial: 0.5,
    poster: implant,
    alt: "3D illustration of a dental implant with its post, abutment and crown separated",
    camera: { position: [2.4, 1.9, 9], target: [0, 0, 0], lens: 64 },
    turn: Math.PI,
  },
  crown: {
    tab: "Dental crown",
    title: "A cover that rebuilds the tooth",
    text: "When a tooth is too weak for a filling, it can be shaped to leave a solid core. The crown fits over that core and takes the force of biting.",
    parts: [
      { name: "Crown", text: "Made to match the shape of the tooth." },
      { name: "Prepared tooth", text: "The natural tooth, shaped to hold it." },
    ],
    slider: { label: "Lift the crown", from: "Fitted", to: "Lifted" },
    initial: 0.6,
    poster: crown,
    alt: "3D illustration of a dental crown lifted above a prepared tooth",
    camera: { position: [2.4, 2.4, 9], target: [0, 0, 0], lens: 62 },
    turn: Math.PI,
  },
  alignment: {
    tab: "Tooth alignment",
    title: "Small movements add up",
    text: "Braces and aligners move teeth a fraction at a time. This shows the idea, not a predicted result: every mouth moves differently.",
    parts: [
      { name: "Before", text: "Crowded or turned teeth are harder to clean between." },
      { name: "After", text: "Teeth sit along a smoother curve." },
    ],
    slider: { label: "Move the teeth", from: "Crowded", to: "Aligned" },
    initial: 1,
    poster: alignment,
    alt: "3D illustration of eight upper front teeth in an even curve",
    camera: { position: [0, 1.2, 11], target: [0, 0.65, -0.4], lens: 58 },
    turn: 0.6,
  },
};
