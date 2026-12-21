"use client";

import { useReducedMotion, useScroll, useTransform } from "motion/react";
import * as m from "motion/react-m";
import Image, { type StaticImageData } from "next/image";
import { useRef } from "react";
import { cn } from "@/lib/utils";

export function ParallaxImage({ src, alt, sizes, className, focus, preload }: { src: StaticImageData; alt: string; sizes: string; className?: string; focus?: string; preload?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-5%", "5%"]);

  return (
    <div ref={ref} className={cn("relative overflow-hidden rounded-sm bg-secondary", className)}>
      <m.div
        className="absolute -inset-y-[7%] inset-x-0"
        style={{ y: still ? 0 : y }}
        // A slow pull back as the picture enters. Pictures already on screen when the page opens stay put.
        initial={{ scale: preload ? 1 : 1.1 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
      >
        <Image src={src} alt={alt} fill sizes={sizes} placeholder="blur" preload={preload} style={{ objectPosition: focus }} className="object-cover" />
      </m.div>
    </div>
  );
}
