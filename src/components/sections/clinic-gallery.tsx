import Link from "next/link";
import { Reveal } from "@/components/animation/reveal";
import { ImageContainer } from "@/components/ui/image-container";
import { clinic } from "@/config/clinic";
import { stockPhotos } from "@/config/images";
import { Section } from "./section";
import { SectionHeading } from "./section-heading";

const real = clinic.photos.length >= 3;
const [first, second, third] = real ? clinic.photos : stockPhotos;

/** Shows the clinic's own photographs once three are supplied. Until then, stock photographs labelled as such. */
export function ClinicGallery() {
  return (
    <Section>
      <SectionHeading
        title={real ? "Inside the clinic" : "A look at a modern dental room"}
        action={<Link href="/gallery" className="text-link inline-flex min-h-11 items-center text-lg text-primary">View the gallery</Link>}
        className="mb-10 md:mb-14"
      >
        {!real && <p>Temporary stock photographs. They do not show {clinic.name}.</p>}
      </SectionHeading>
      <div className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-12 md:gap-x-6">
        <Reveal className="col-span-2 md:col-span-7">
          <ImageContainer {...first} sizes="(min-width: 768px) 56vw, 92vw" />
        </Reveal>
        <Reveal className="md:col-span-4 md:col-start-9 md:mt-28" delay={0.1}>
          <ImageContainer {...second} ratio="portrait" sizes="(min-width: 768px) 31vw, 45vw" />
        </Reveal>
        <Reveal className="max-md:mt-12 md:col-span-5 md:col-start-3 md:-mt-24">
          <ImageContainer {...third} sizes="(min-width: 768px) 39vw, 45vw" className="max-md:aspect-[4/5]" />
        </Reveal>
      </div>
    </Section>
  );
}
