"use client";

import dynamic from "next/dynamic";
import { SceneFrame } from "@/components/3d/scene-frame";
import poster from "../../../public/images/poster-tooth.webp";

const ToothHero = dynamic(() => import("@/components/3d/ToothHero"), { ssr: false });

export function HeroVisual() {
  return (
    <SceneFrame
      // The scale matches heroCamera.zoom, so the still lines up with the live tooth.
      still={{ src: poster, alt: "3D illustration of a ceramic molar", sizes: "(min-width: 1024px) 50vw, 90vw", preload: true, className: "scale-115 md:scale-105 lg:scale-100" }}
      stillWhenReduced
      className="-mx-5 -mt-6 h-[24rem] sm:mt-4 md:h-[34rem] lg:absolute lg:inset-y-0 lg:right-0 lg:mx-0 lg:mt-10 lg:h-auto lg:w-[56%]"
    >
      {(scene) => <ToothHero {...scene} />}
    </SceneFrame>
  );
}
