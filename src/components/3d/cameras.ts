import type { Vec3 } from "./models";

export type Screen = "phone" | "tablet" | "desktop";
export type CameraConfig = { position: Vec3; target: Vec3; lens: number; zoom?: Record<Screen, number> };

/** Position and lens match poster_tooth() in assets/blender/build.py. The zoom matches the still's scale in hero-visual.tsx. */
export const heroCamera: CameraConfig = { position: [0, 1.9, 9.2], target: [0, -0.3, 0], lens: 72, zoom: { phone: 1.15, tablet: 1.05, desktop: 1 } };

/** How far the hero camera travels: up and in as the page scrolls, sideways with the pointer. */
export const heroTravel: Record<Screen, { rise: number; push: number; sway: number }> = {
  phone: { rise: 1.2, push: 0.6, sway: 0 },
  tablet: { rise: 1.8, push: 1, sway: 0.3 },
  desktop: { rise: 2.4, push: 1.4, sway: 0.45 },
};

/** Same breakpoints as the page: 768 and 1024px. */
export const screenSize = (): Screen => (window.innerWidth < 768 ? "phone" : window.innerWidth < 1024 ? "tablet" : "desktop");

/** Vertical field of view of the Blender camera that rendered the matching still (36mm sensor). */
export const lensToFov = (lens: number) => (2 * Math.atan(18 / lens) * 180) / Math.PI;
