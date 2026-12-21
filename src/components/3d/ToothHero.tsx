"use client";

import { a, useSpring } from "@react-spring/three";
import { useGLTF } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import { AdditiveBlending, Color, MathUtils, ShaderMaterial, type Group, type Mesh, type Points } from "three";
import { heroCamera, heroTravel, screenSize } from "./cameras";
import type { Vec3 } from "./models";
import { SceneCanvas } from "./SceneCanvas";
import type { SceneState } from "./scene-frame";

const MODEL = "/models/tooth.glb";
const DEG = Math.PI / 180;
// The baked vertex colours are tuned for Blender. This leaves room for bright reflections.
const TINT = new Color(0.5, 0.52, 0.57);
// Gloss comes from the surface itself. A clearcoat layer draws dark hairlines along thin edges.
const GLAZE = { roughness: 0.05, ior: 2.2, envMapIntensity: 0.85 };

useGLTF.preload(MODEL, false, true);

/** Seconds without pointer or scroll before the scene comes to rest. */
const IDLE = 5;
/** The scene's own clock. It slows to a stop when nobody is interacting, so nothing freezes mid-move or jumps on waking. */
const drift = { time: 0, rate: 1, quiet: 0 };

const step = (delta: number) => Math.min(delta, 0.05);

function Drift({ onRest }: { onRest: () => void }) {
  useFrame((_, delta) => {
    const d = step(delta);
    drift.quiet += d;
    drift.rate = MathUtils.damp(drift.rate, drift.quiet > IDLE ? 0 : 1, 1.5, d);
    drift.time += d * drift.rate;
    if (drift.quiet > IDLE + 4) onRest();
  });
  return null;
}

/** False once the scene has come to rest. Moving the pointer, scrolling or touching wakes it. */
function useAwake() {
  const [awake, setAwake] = useState(true);
  useEffect(() => {
    const wake = () => {
      drift.quiet = 0;
      setAwake(true);
    };
    wake();
    const events = ["pointermove", "scroll", "touchstart"] as const;
    for (const e of events) window.addEventListener(e, wake, { passive: true });
    return () => {
      for (const e of events) window.removeEventListener(e, wake);
    };
  }, []);
  return [awake, () => setAwake(false)] as const;
}

function Tooth() {
  const { nodes } = useGLTF(MODEL, false, true);
  const follow = useRef<Group>(null);
  const { scale, turn } = useSpring({ from: { scale: 0.94, turn: -0.5 }, to: { scale: 1, turn: 0 }, config: { tension: 60, friction: 22 } });
  const mesh = nodes.Tooth as Mesh;

  useFrame(({ pointer }, delta) => {
    const g = follow.current!;
    const d = step(delta);
    g.rotation.y = MathUtils.damp(g.rotation.y, pointer.x * 0.35 + Math.sin(drift.time * 0.25) * 0.35, 2.5, d);
    g.rotation.x = MathUtils.damp(g.rotation.x, -pointer.y * 0.16, 2.5, d);
    g.position.y = Math.sin(drift.time * 0.7) * 0.05;
  });

  return (
    <a.group scale={scale} rotation-y={turn}>
      <group ref={follow}>
        <group rotation={[8 * DEG, 24 * DEG, 10 * DEG, "YZX"]}>
          <mesh castShadow receiveShadow geometry={mesh.geometry} position={mesh.position} rotation={mesh.rotation} scale={mesh.scale}>
            <meshPhysicalMaterial {...GLAZE} color={TINT} vertexColors />
          </mesh>
        </group>
      </group>
    </a.group>
  );
}

/** Clear glass drawn as a bright rim and two highlights. Real refraction would draw the whole scene twice every frame. */
const glass = new ShaderMaterial({
  transparent: true,
  depthWrite: false,
  vertexShader: `
    varying vec3 n; varying vec3 v;
    void main() {
      vec4 p = modelViewMatrix * vec4(position, 1.0);
      n = normalMatrix * normal; v = -p.xyz;
      gl_Position = projectionMatrix * p;
    }`,
  fragmentShader: `
    varying vec3 n; varying vec3 v;
    void main() {
      vec3 N = normalize(n);
      float rim = pow(1.0 - max(dot(N, normalize(v)), 0.0), 2.6);
      float window = smoothstep(0.945, 0.985, dot(N, normalize(vec3(-0.5, 0.62, 0.62))));
      float bounce = smoothstep(0.72, 1.0, dot(N, normalize(vec3(0.55, -0.6, 0.35))));
      gl_FragColor = vec4(mix(vec3(0.72, 0.9, 0.83), vec3(1.0), window), 0.05 + rim * 0.5 + window * 0.75 + bounce * 0.22);
      #include <colorspace_fragment>
    }`,
});

/** A painted soft shadow under the tooth: one flat shape instead of three extra render passes every frame. */
const groundShadow = new ShaderMaterial({
  transparent: true,
  depthWrite: false,
  vertexShader: `varying vec2 p; void main() { p = uv * 2.0 - 1.0; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
  fragmentShader: `varying vec2 p; void main() { float a = max(1.0 - length(p), 0.0); gl_FragColor = vec4(0.004, 0.03, 0.024, 0.5 * a * a * (3.0 - 2.0 * a)); }`,
});

const FLOATING: { at: Vec3; r: number; brass?: boolean }[] = [
  { at: [1.75, 0.95, -0.6], r: 0.34 },
  { at: [-1.4, -1.0, 0.6], r: 0.26 },
  { at: [1.5, -1.45, 0.7], r: 0.12, brass: true },
  { at: [2.5, -0.3, -1.8], r: 0.42 },
  { at: [-1.9, 0.5, -1.4], r: 0.15 },
];

/** Drifts slowly, and shifts against the pointer by depth: near objects move more than far ones. */
function Floating({ count }: { count: number }) {
  const group = useRef<Group>(null);
  useFrame(({ pointer }, delta) => {
    group.current!.children.forEach((object, i) => {
      const [x, y, z] = FLOATING[i].at;
      object.position.x = MathUtils.damp(object.position.x, x - pointer.x * 0.05 * (z + 2.5), 2, step(delta));
      object.position.y = y + Math.sin(drift.time * 0.5 + i * 1.9) * 0.06;
    });
  });
  return (
    <group ref={group}>
      {FLOATING.slice(0, count).map(({ at, r, brass }) => (
        <mesh key={at.join()} position={at} material={brass ? undefined : glass}>
          <sphereGeometry args={[r, 48, 32]} />
          {brass && <meshStandardMaterial color="#d9bb8c" metalness={1} roughness={0.34} envMapIntensity={2} />}
        </mesh>
      ))}
    </group>
  );
}

function Particles({ count }: { count: number }) {
  const ref = useRef<Points>(null);
  const positions = useMemo(() => {
    // Seeded, so every visit gets the same composition.
    const random = (n: number) => {
      const v = Math.sin(n * 127.1) * 43758.5453;
      return v - Math.floor(v);
    };
    return Float32Array.from({ length: count * 3 }, (_, i) => (random(i + 1) - 0.5) * [8, 5.5, 4][i % 3]);
  }, [count]);
  useFrame(() => {
    ref.current!.rotation.y = drift.time * 0.015;
  });
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.018} color="#e9dcc4" transparent opacity={0.55} depthWrite={false} blending={AdditiveBlending} />
    </points>
  );
}

function CameraRig() {
  useFrame(({ camera, pointer }, delta) => {
    const { rise, push, sway } = heroTravel[screenSize()];
    const [x, y, z] = heroCamera.position;
    const progress = Math.min(window.scrollY / window.innerHeight, 1);
    const d = step(delta);
    camera.position.x = MathUtils.damp(camera.position.x, x + pointer.x * sway, 2, d);
    camera.position.y = MathUtils.damp(camera.position.y, y + progress * rise, 4, d);
    camera.position.z = MathUtils.damp(camera.position.z, z - progress * push, 4, d);
    camera.lookAt(...heroCamera.target);
  });
  return null;
}

/** Pointer position across the whole window, because text sits on top of part of the canvas. */
function WindowPointer() {
  const pointer = useThree((s) => s.pointer);
  useEffect(() => {
    if (!matchMedia("(pointer: fine)").matches) return;
    const move = (e: PointerEvent) => pointer.set((e.clientX / window.innerWidth) * 2 - 1, 1 - (e.clientY / window.innerHeight) * 2);
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [pointer]);
  return null;
}

export default function ToothHero(scene: SceneState) {
  const full = scene.quality === "full";
  const [awake, rest] = useAwake();
  return (
    <SceneCanvas {...scene} camera={heroCamera} lighting="porcelain" shadows animate={awake} className="pointer-events-none!">
      <Drift onRest={rest} />
      <Tooth />
      <mesh position={[0.15, -2.2, 0]} rotation-x={-Math.PI / 2} scale={[4, 2.6, 1]} material={groundShadow}>
        <planeGeometry />
      </mesh>
      <Floating count={full ? FLOATING.length : 2} />
      <Particles count={full ? 160 : 50} />
      <CameraRig />
      <WindowPointer />
    </SceneCanvas>
  );
}
