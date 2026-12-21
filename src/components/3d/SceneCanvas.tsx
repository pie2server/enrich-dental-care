"use client";

import { PerformanceMonitor } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { NeutralToneMapping, type PerspectiveCamera } from "three";
import { lensToFov, screenSize, type CameraConfig } from "./cameras";
import { Lights, type Lighting } from "./lighting";
import type { SceneState } from "./scene-frame";

export const ENAMEL = { color: "#fbf8f1", roughness: 0.24, clearcoat: 0.7, clearcoatRoughness: 0.12, envMapIntensity: 1.15 };

const START_DPR = { lite: 1.5, full: 1.75 };

/** Compiles shaders in the background before the first frame, so the page never freezes while the GPU driver works. */
function Warmup({ onCompiled, onFail }: { onCompiled: () => void; onFail: () => void }) {
  const { gl, scene, camera } = useThree();
  const fail = useRef(onFail);
  useEffect(() => {
    let active = true;
    const stop = () => active && fail.current();
    gl.compileAsync(scene, camera).then(() => active && onCompiled(), stop);
    // Phones drop the graphics context under memory pressure. Go back to the still.
    gl.domElement.addEventListener("webglcontextlost", stop);
    return () => {
      active = false;
      gl.domElement.removeEventListener("webglcontextlost", stop);
    };
  }, [gl, scene, camera, onCompiled]);
  return null;
}

/** Tells the page the first frame is on screen, so the still can fade out. */
function FirstFrame({ onReady }: { onReady: () => void }) {
  const done = useRef(false);
  useFrame(() => {
    if (done.current) return;
    done.current = true;
    requestAnimationFrame(onReady);
  });
  return null;
}

/** Aims the camera and picks the zoom for this screen size, again after a resize or rotation. */
function CameraSetup({ target, zoom }: CameraConfig) {
  const get = useThree((s) => s.get);
  const width = useThree((s) => s.size.width);
  useEffect(() => {
    const { camera, invalidate } = get() as { camera: PerspectiveCamera; invalidate: () => void };
    camera.zoom = zoom?.[screenSize()] ?? 1;
    camera.lookAt(...target);
    camera.updateProjectionMatrix();
    invalidate();
  }, [get, target, zoom, width]);
  return null;
}

type Props = SceneState & {
  camera: CameraConfig;
  lighting?: Lighting;
  shadows?: boolean;
  /** Draw every frame. Otherwise the scene draws only when something changes. */
  animate?: boolean;
  className?: string;
  children: ReactNode;
};

/** The one place a WebGL canvas is created. Use it inside SceneFrame, which decides when it loads. */
export function SceneCanvas({ visible, quality, onReady, onFail, camera, lighting = "studio", shadows = false, animate = false, className, children }: Props) {
  const [compiled, setCompiled] = useState(false);
  const [maxDpr, setMaxDpr] = useState(START_DPR[quality]);
  const onCompiled = useCallback(() => setCompiled(true), []);
  return (
    <Canvas
      className={className}
      frameloop={!visible || !compiled ? "never" : animate ? "always" : "demand"}
      shadows={shadows && "percentage"}
      dpr={[1, maxDpr]}
      camera={{ position: camera.position, fov: lensToFov(camera.lens) }}
      gl={{ alpha: true, antialias: true, powerPreference: "high-performance", toneMapping: NeutralToneMapping }}
      onCreated={({ gl }) => {
        // Reading shader errors forces the driver to finish compiling on the main thread. Useful only in development.
        gl.debug.checkShaderErrors = process.env.NODE_ENV !== "production";
      }}
    >
      <CameraSetup {...camera} />
      <Lights preset={lighting} quality={quality} shadows={shadows} />
      {children}
      <Warmup onCompiled={onCompiled} onFail={onFail} />
      <FirstFrame onReady={onReady} />
      {/* Below 24 frames a second for about 2.5s: draw fewer pixels. Still too slow: go back to the still image. */}
      {animate && <PerformanceMonitor bounds={() => [24, Infinity]} onDecline={() => (maxDpr > 1 ? setMaxDpr(1) : onFail())} />}
    </Canvas>
  );
}
