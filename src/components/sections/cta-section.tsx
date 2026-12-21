import type { StaticImageData } from "next/image";
import { ParallaxImage } from "@/components/animation/parallax-image";
import { Reveal } from "@/components/animation/reveal";

/** Green call to action. The text lines up with the page, the image runs to the edge. */
export function CtaSection({ title, image, actions, children }: { title: string; image: { src: StaticImageData; alt: string }; actions: React.ReactNode; children: React.ReactNode }) {
  return (
    <section className="tone-green">
      <div className="grid md:grid-cols-2">
        <Reveal className="self-center px-gutter py-section lg:pl-[max(var(--gutter),calc((100vw-var(--page))/2+var(--gutter)))]">
          <h2 className="max-w-[14ch]">{title}</h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-muted-foreground">{children}</p>
          <div className="mt-9 flex flex-wrap gap-3">{actions}</div>
        </Reveal>
        <ParallaxImage src={image.src} alt={image.alt} sizes="(min-width: 768px) 50vw, 100vw" className="min-h-[26rem] rounded-none md:min-h-[36rem] lg:min-h-[42rem]" />
      </div>
    </section>
  );
}
