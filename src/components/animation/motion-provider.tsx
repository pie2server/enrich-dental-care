"use client";

import Lenis from "lenis";
import { domAnimation, LazyMotion, MotionConfig } from "motion/react";
import { useEffect } from "react";

export function MotionProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    // Touch devices already scroll smoothly, and reduced motion means native scrolling.
    if (!matchMedia("(prefers-reduced-motion: no-preference) and (pointer: fine)").matches) return;
    const lenis = new Lenis({ autoRaf: false, anchors: true, lerp: 0.14 });

    // Runs only while the page is scrolling. Lenis's own loop would run on every frame, forever.
    let frame = 0;
    let until = 0;
    const tick = (time: number) => {
      lenis.raf(time);
      frame = lenis.isScrolling || time < until ? requestAnimationFrame(tick) : 0;
    };
    const wake = () => {
      const now = performance.now();
      until = now + 200;
      if (frame) return;
      lenis.raf(now); // Sets the clock, so the first step is not as long as the pause before it.
      frame = requestAnimationFrame(tick);
    };
    lenis.on("virtual-scroll", wake);
    document.addEventListener("click", wake, true); // Links to a place on the page
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("click", wake, true);
      lenis.destroy();
    };
  }, []);

  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}
