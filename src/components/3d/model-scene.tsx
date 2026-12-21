"use client";

import { a, useSpring, type SpringValue } from "@react-spring/three";
import { useGLTF } from "@react-three/drei";
import { useMemo } from "react";
import { MeshPhysicalMaterial, MeshStandardMaterial, type Mesh } from "three";
import type { ModelId } from "@/types/clinic";
import { models, type Vec3 } from "./models";
import { ENAMEL, SceneCanvas } from "./SceneCanvas";
import type { SceneState } from "./scene-frame";

const enamel = new MeshPhysicalMaterial(ENAMEL);
const dentin = new MeshStandardMaterial({ color: "#dcb987", roughness: 0.5 });
const materials: Record<string, MeshStandardMaterial> = {
  Dentin: dentin,
  Prepared: dentin,
  Pulp: new MeshPhysicalMaterial({ color: "#b5483f", roughness: 0.4, clearcoat: 0.3 }),
  Screw: new MeshStandardMaterial({ color: "#c9cdca", metalness: 1, roughness: 0.3 }),
  Abutment: new MeshStandardMaterial({ color: "#c3a473", metalness: 1, roughness: 0.28 }),
};

/** How far each part travels as the slider goes from 0 to 1. */
const TRAVEL: Partial<Record<ModelId, Record<string, Vec3>>> = {
  anatomy: { Enamel: [0, 0.75, 0], Pulp: [0, 0, 1.5] },
  implant: { Screw: [0, -0.2, 0], Abutment: [0, 0.5, 0], Crown: [0, 1.7, 0] },
  crown: { Crown: [0, 1.25, 0], Prepared: [0, -0.25, 0] },
};

// Spacing, curve and jitter match arch() in assets/blender/build.py.
const ARCH = ["Central", "Lateral", "Canine", "Premolar"].flatMap((name, i) => {
  const x = [0.5, 1.38, 2.16, 2.84][i];
  const jitter = [[0.1, -0.16, 14], [-0.05, 0.22, -20], [0.06, -0.18, 12], [0, 0.1, -14]];
  return [1, -1].map((side) => {
    const [up, out, twist] = jitter[side > 0 ? i : (i + 1) % 4];
    return { name, key: `${name}${side}`, position: [side * x, 0, -0.13 * x * x] as Vec3, turn: side * Math.atan(0.26 * x), up, out, twist: (twist * Math.PI) / 180 };
  });
});

// React Spring animates tuples at runtime, but its types only describe single numbers here.
const along = (amount: SpringValue<number>, at: (t: number) => Vec3) => amount.to(at) as unknown as Vec3;

function Part({ mesh }: { mesh: Mesh }) {
  return <mesh geometry={mesh.geometry} material={materials[mesh.name] ?? enamel} position={mesh.position} rotation={mesh.rotation} scale={mesh.scale} />;
}

function Model({ id, amount }: { id: ModelId; amount: SpringValue<number> }) {
  const { scene } = useGLTF(`/models/${id}.glb`, false, true);
  const meshes = useMemo(() => {
    const found: Record<string, Mesh> = {};
    scene.traverse((o) => {
      if ((o as Mesh).isMesh) found[o.name] = o as Mesh;
    });
    return found;
  }, [scene]);

  if (id === "alignment") {
    return ARCH.map(({ name, key, position, turn, up, out, twist }) => (
      <a.group
        key={key}
        position={along(amount, (t) => [position[0], up * (1 - t), position[2] - out * (1 - t)])}
        rotation-y={amount.to((t) => turn + twist * (1 - t))}
      >
        <Part mesh={meshes[name]} />
      </a.group>
    ));
  }
  return Object.entries(meshes).map(([name, mesh]) => (
    <a.group key={name} position={along(amount, (t) => (TRAVEL[id]?.[name] ?? [0, 0, 0]).map((v) => v * t) as Vec3)}>
      <Part mesh={mesh} />
    </a.group>
  ));
}

type Props = SceneState & { id: ModelId; amount: number; rotation: number; reduced: boolean };

export default function ModelScene({ id, amount, rotation, reduced, ...scene }: Props) {
  const spring = useSpring({ amount, rotation, immediate: reduced, config: { tension: 120, friction: 24 } });
  return (
    <SceneCanvas {...scene} camera={models[id].camera}>
      <a.group rotation-y={spring.rotation}>
        <Model id={id} amount={spring.amount} />
      </a.group>
    </SceneCanvas>
  );
}
