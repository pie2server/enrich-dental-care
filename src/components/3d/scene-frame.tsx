"use client";

import { Suspense, useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { SceneErrorBoundary } from "./scene-error-boundary";
import { sceneQuality, type Quality } from "./scene-quality";
import { SceneFallback, type Still } from "./SceneFallback";
import { SceneLoader } from "./SceneLoader";

export type SceneState = { visible: boolean; quality: Quality; onReady: () => void; onFail: () => void };

type Props = {
  still: Still;
  /** Keep the still image when the visitor prefers reduced motion. */
  stillWhenReduced?: boolean;
  className?: string;
  onLive?: (live: boolean) => void;
  children: (state: SceneState) => ReactNode;
};

/**
 * Shows a still image first, then swaps in WebGL once the page has loaded, the frame is near the screen and the device can cope.
 * Scenes unload when they are well off screen, so a page with several holds one canvas at a time.
 */
export function SceneFrame({ still, stillWhenReduced, className, onLive, children }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [quality, setQuality] = useState<Quality | null>(null);
  const [near, setNear] = useState(false);
  const [visible, setVisible] = useState(false);
  const [ready, setReady] = useState(false);

  const setLive = (live: boolean) => {
    setReady(live);
    onLive?.(live);
  };
  const reset = useRef(setLive);
  useEffect(() => {
    reset.current = setLive;
  });

  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let idle = 0;
    const check = () => {
      const next = stillWhenReduced && motion.matches ? null : sceneQuality();
      if (!next) reset.current(false);
      setQuality(next);
    };
    const begin = () => {
      // Safari has no requestIdleCallback.
      if ("requestIdleCallback" in window) idle = requestIdleCallback(check, { timeout: 2000 });
      else idle = setTimeout(check, 200) as unknown as number;
    };
    if (document.readyState === "complete") begin();
    else window.addEventListener("load", begin, { once: true });
    motion.addEventListener("change", check);

    const nearby = new IntersectionObserver(
      ([entry]) => {
        setNear(entry.isIntersecting);
        if (!entry.isIntersecting) reset.current(false);
      },
      { rootMargin: "500px" },
    );
    const onScreen = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    nearby.observe(ref.current!);
    onScreen.observe(ref.current!);
    return () => {
      window.removeEventListener("load", begin);
      motion.removeEventListener("change", check);
      nearby.disconnect();
      onScreen.disconnect();
      if ("cancelIdleCallback" in window) cancelIdleCallback(idle);
      else clearTimeout(idle);
    };
  }, [stillWhenReduced]);

  const fail = () => {
    setLive(false);
    setQuality(null);
  };
  const mounted = quality && near;

  return (
    <div ref={ref} data-scene={!mounted ? "still" : ready ? "live" : "loading"} className={cn("relative", className)}>
      <SceneFallback {...still} hidden={ready} />
      {mounted && (
        <>
          <div aria-hidden className={cn("absolute inset-0 transition-opacity duration-700", !ready && "opacity-0")}>
            <SceneErrorBoundary onError={fail}>
              <Suspense fallback={null}>{children({ visible, quality, onReady: () => setLive(true), onFail: fail })}</Suspense>
            </SceneErrorBoundary>
          </div>
          {!ready && <SceneLoader />}
        </>
      )}
    </div>
  );
}
