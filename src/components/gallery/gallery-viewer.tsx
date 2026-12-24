"use client";

import { animate, useMotionValue, useReducedMotion, useTransform } from "motion/react";
import * as m from "motion/react-m";
import Image from "next/image";
import { useCallback, useEffect, useRef } from "react";
import type { GalleryItem } from "./gallery-grid";

const FLICK = 110; // Pixels a second. A flick this fast counts, however short it is.
const wrap = (n: number, length: number) => ((n % length) + length) % length;

/** One image at a time, following the finger. The neighbours are ready on either side, so nothing flashes. */
export function GalleryViewer({ items, position, onMove }: { items: GalleryItem[]; position: number; onMove: (by: number) => void }) {
  // Where the strip is, counted in images. It moves with the finger, then springs to the image in view.
  const strip = useMotionValue(-position);
  const x = useTransform(strip, (at) => `${at * 100}%`);
  const reduced = useReducedMotion();
  const drag = useRef<{ x: number; from: number; width: number } | null>(null);

  const settle = useCallback(
    () => animate(strip, -position, reduced ? { duration: 0 } : { type: "spring", visualDuration: 0.45, bounce: 0.1, velocity: strip.getVelocity() }),
    [strip, position, reduced],
  );

  useEffect(() => {
    settle();
  }, [settle]);

  const end = (clientX: number, cancelled = false) => {
    if (!drag.current) return;
    const { x: startX, width } = drag.current;
    drag.current = null;
    const moved = clientX - startX;
    const speed = strip.getVelocity() * width;
    // A flick decides by its direction, so flicking back cancels. A slow drag decides by distance.
    const go = Math.abs(speed) > FLICK ? Math.abs(moved) > 10 && Math.sign(speed) === Math.sign(moved) : Math.abs(moved) > 50;
    if (go && !cancelled) onMove(moved < 0 ? 1 : -1);
    else settle();
  };

  return (
    <div
      className="relative min-h-0 flex-1 touch-pan-y select-none"
      onPointerDown={(e) => {
        if (items.length < 2 || !e.isPrimary) return;
        e.currentTarget.setPointerCapture(e.pointerId);
        strip.stop();
        drag.current = { x: e.clientX, from: strip.get(), width: e.currentTarget.clientWidth };
      }}
      onPointerMove={(e) => {
        if (drag.current && e.isPrimary) strip.set(drag.current.from + (e.clientX - drag.current.x) / drag.current.width);
      }}
      onPointerUp={(e) => e.isPrimary && end(e.clientX)}
      onPointerCancel={(e) => e.isPrimary && end(e.clientX, true)}
    >
      <m.div className="absolute inset-0" style={{ x }}>
        {(items.length > 1 ? [-1, 0, 1] : [0]).map((offset) => {
          const at = position + offset;
          const item = items[wrap(at, items.length)];
          return (
            <div key={at} aria-hidden={offset !== 0} className="absolute inset-y-0 w-full" style={{ left: `${at * 100}%` }}>
              <Image src={item.src} alt={offset === 0 ? item.alt : ""} fill draggable={false} loading="eager" placeholder={typeof item.src === "string" ? "empty" : "blur"} sizes="100vw" className="object-contain p-4 md:p-10" />
            </div>
          );
        })}
      </m.div>
    </div>
  );
}
