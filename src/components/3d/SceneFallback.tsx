import Image, { type StaticImageData } from "next/image";
import { cn } from "@/lib/utils";

export type Still = { src: StaticImageData; alt: string; sizes: string; preload?: boolean; className?: string };

/** The still render. It is the first thing shown, and all that is shown where live 3D does not run. */
export function SceneFallback({ src, alt, sizes, preload, className, hidden }: Still & { hidden: boolean }) {
  return (
    <div className={cn("absolute inset-0 flex items-center justify-center transition-opacity duration-700", hidden && "opacity-0")}>
      <Image src={src} alt={alt} sizes={sizes} preload={preload} className={cn("h-full w-auto max-w-none", className)} />
    </div>
  );
}
