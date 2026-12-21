import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { ParallaxImage } from "@/components/animation/parallax-image";
import { Reveal } from "@/components/animation/reveal";
import { clinic } from "@/config/clinic";
import { stills } from "@/config/images";
import { Section } from "./section";

export function Intro() {
  return (
    <Section>
      <div className="grid gap-x-10 gap-y-10 lg:grid-cols-12">
        <Reveal className="lg:col-span-10">
          <h2 className="max-w-[15ch] text-(length:--type-title) leading-[1.02]">Dental care, close to home in Nizampet</h2>
        </Reveal>
        <div className="grid grid-cols-[1fr_0.6fr] items-end gap-4 md:gap-6 lg:order-2 lg:col-span-8">
          <ParallaxImage src={stills.macro.src} alt={stills.macro.alt} sizes="(min-width: 1024px) 44vw, 60vw" className="aspect-square md:aspect-[6/5]" />
          <ParallaxImage src={stills.crown.src} alt={stills.crown.alt} sizes="(min-width: 1024px) 25vw, 36vw" className="aspect-[4/5]" />
        </div>
        <Reveal className="self-end lg:col-span-4 lg:pr-4">
          <p className="lead">
            {clinic.name} is on High Tension Line Road, opposite Mithra Hills Arch. Come in with a problem, a question, or simply because it has been a while.
          </p>
          <div className="mt-6 flex flex-wrap gap-x-7 text-lg text-primary">
            <Link href="/about" className="text-link inline-flex min-h-11 items-center">About the clinic</Link>
            <a href={clinic.mapsUrl} target="_blank" rel="noopener noreferrer" className="text-link inline-flex min-h-11 items-center gap-1.5">
              Get directions <ArrowUpRight aria-hidden className="size-4" />
              <span className="sr-only">(opens Google Maps)</span>
            </a>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
