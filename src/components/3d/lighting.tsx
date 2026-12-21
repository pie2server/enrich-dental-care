import { Environment, Lightformer } from "@react-three/drei";
import type { Vec3 } from "./models";
import type { Quality } from "./scene-quality";

type Light = { position: Vec3; intensity: number; color: string };
type Preset = { ambient: number; key: Light; fill: Light; surround: string; softboxes: (Light & { scale: Vec3 })[] };

/** Softbox lighting built in code, so nothing is fetched from a CDN. */
export const lighting = {
  /** Even light for models people inspect. */
  studio: {
    ambient: 0.4,
    key: { position: [-4, 6, 5], intensity: 1.8, color: "#fffaf2" },
    fill: { position: [5, 2, 3], intensity: 0.7, color: "#e8f5ef" },
    surround: "#5f6f68",
    softboxes: [
      { position: [-4, 4, 4], scale: [3, 3, 1], intensity: 4, color: "#fff6e8" },
      { position: [5, 1, 3], scale: [1.2, 4, 1], intensity: 2, color: "#d9f3e8" },
      { position: [1, 4, -5], scale: [5, 2, 1], intensity: 3, color: "#ffe9c8" },
    ],
  },
  /** More shape and a bright edge, for the hero on green. */
  porcelain: {
    ambient: 0.8,
    key: { position: [-4, 6, 5], intensity: 1.2, color: "#fffaf2" },
    fill: { position: [5, 2, 3], intensity: 0.35, color: "#e8f5ef" },
    surround: "#5a6b64",
    softboxes: [
      { position: [-3.5, 2.6, 5], scale: [2.6, 4, 1], intensity: 18, color: "#fffaf2" },
      { position: [4.5, 1.6, 4], scale: [1.3, 4.8, 1], intensity: 14.4, color: "#eefaf4" },
      { position: [0, 6, 0], scale: [5, 5, 1], intensity: 1.4, color: "#fff8ee" },
      { position: [1, 4, -5], scale: [6, 2, 1], intensity: 5, color: "#fff0d8" },
    ],
  },
} satisfies Record<string, Preset>;

export type Lighting = keyof typeof lighting;

export function Lights({ preset, quality, shadows }: { preset: Lighting; quality: Quality; shadows: boolean }) {
  const { ambient, key, fill, surround, softboxes }: Preset = lighting[preset];
  return (
    <>
      <ambientLight intensity={ambient} color="#f4f6f2" />
      <directionalLight {...key} castShadow={shadows} shadow-mapSize={quality === "full" ? 1024 : 512} shadow-radius={5} shadow-normalBias={0.04}>
        <orthographicCamera attach="shadow-camera" args={[-2.6, 2.6, 2.6, -2.6, 1, 16]} />
      </directionalLight>
      <directionalLight {...fill} />
      {/* Rendered once, then reused as a reflection map. */}
      <Environment resolution={quality === "full" ? 256 : 128} frames={1}>
        <color attach="background" args={[surround]} />
        {softboxes.map((box) => (
          <Lightformer key={box.position.join()} form="rect" target={[0, 0, 0]} {...box} />
        ))}
      </Environment>
    </>
  );
}
