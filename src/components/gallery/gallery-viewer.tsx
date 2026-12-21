"use client";

import { animate, useMotionValue, useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import Image from "next/image";
import { useRef } from "react";
import type { GalleryItem } from "./gallery-grid";

const SLIDE = { duration: 0.45, ease: [0.22, 1, 0.36, 1] as const };
const wrap = (n: number, length: number) => ((n % length) + length) % length;

/** One image at a time, following the finger. The neighbours are ready on either side, so nothing flashes. */
export function GalleryViewer({ items, position, onMove }: { items: GalleryItem[]; position: number; onMove: (by: number) => void }) {
  const x = useMotionValue(0);
  const reduced = useReducedMotion();
  const start = useRef<number | null>(null);

  const end = (clientX: number) => {
    if (start.current === null) return;
    const moved = clientX - start.current;
    start.current = null;
    if (Math.abs(moved) > 50) onMove(moved < 0 ? 1 : -1);
    animate(x, 0, reduced ? { duration: 0 } : SLIDE);
  };

  return (
    <m.div
      style={{ x }}
      className="relative min-h-0 flex-1 touch-pan-y select-none"
      onPointerDown={(e) => {
        if (items.length < 2) return;
        e.currentTarget.setPointerCapture(e.pointerId);
        start.current = e.clientX;
      }}
      onPointerMove={(e) => {
        if (start.current !== null) x.set(e.clientX - start.current);
      }}
      onPointerUp={(e) => end(e.clientX)}
      onPointerCancel={(e) => end(e.clientX)}
    >
      <div className="absolute inset-0 transition-transform duration-450 ease-out-soft" style={{ transform: `translateX(${-position * 100}%)` }}>
        {(items.length > 1 ? [-1, 0, 1] : [0]).map((offset) => {
          const at = position + offset;
          const item = items[wrap(at, items.length)];
          return (
            <div key={at} aria-hidden={offset !== 0} className="absolute inset-y-0 w-full" style={{ left: `${at * 100}%` }}>
              <Image src={item.src} alt={offset === 0 ? item.alt : ""} fill draggable={false} loading="eager" placeholder={typeof item.src === "string" ? "empty" : "blur"} sizes="100vw" className="object-contain p-4 md:p-10" />
            </div>
          );
        })}
      </div>
    </m.div>
  );
}
