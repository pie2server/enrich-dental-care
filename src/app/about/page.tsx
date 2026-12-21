import Link from "next/link";
import { ParallaxImage } from "@/components/animation/parallax-image";
import { Reveal } from "@/components/animation/reveal";
import { BookingCta } from "@/components/sections/booking-cta";
import { Dentists } from "@/components/sections/dentists";
import { Location } from "@/components/sections/location";
import { PageHeader } from "@/components/sections/page-header";
import { Section } from "@/components/sections/section";
import { SectionHeading } from "@/components/sections/section-heading";
import { ImageContainer } from "@/components/ui/image-container";
import { clinic } from "@/config/clinic";
import { stills } from "@/config/images";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "About the clinic",
  description: "Enrich Dental Care is a dental clinic on High Tension Line Road in Nizampet, Hyderabad, opposite Mithra Hills Arch.",
  path: "/about",
});

// Draft wording. The clinic should approve it, see docs/CONTENT_REQUIREMENTS.md.
const philosophy = [
  { title: "Explain first.", text: "You should know what a treatment involves, and what else could work, before you agree to it." },
  { title: "Leave room for questions.", text: "If something is unclear, ask again. Each treatment guide ends with questions you can bring along." },
  { title: "Let people decide.", text: "Our guides are a starting point. The right choice depends on an examination, and it stays yours." },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader title="A dental clinic for Nizampet">
        <p>Enrich Dental Care is on the first floor on High Tension Line Road, opposite Mithra Hills Arch.</p>
      </PageHeader>
      <div className="wrap">
        <ParallaxImage src={stills.arch.src} alt={stills.arch.alt} sizes="(min-width: 1344px) 1264px, 94vw" className="aspect-[4/3] md:aspect-[21/9]" preload />
      </div>

      <Section>
        <SectionHeading title="Good decisions start with clear information" className="mb-14 md:mb-20" />
        <div className="space-y-12 md:space-y-16">
          {philosophy.map(({ title, text }, i) => (
            <Reveal key={title} className={["", "lg:ml-[16.66%]", "lg:ml-[33.33%]"][i]}>
              <div className="grid gap-4 border-t border-primary/25 pt-7 md:grid-cols-2 md:gap-12">
                <h3 className="text-3xl text-primary md:text-4xl">{title}</h3>
                <p className="lead">{text}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Link href="/treatments" className="text-link mt-12 inline-flex min-h-11 items-center text-lg text-primary">Read the treatment guides</Link>
      </Section>

      <Dentists />

      {/* Real photographs only. Stock pictures here would pass for the clinic. */}
      {clinic.photos.length > 0 && (
        <Section tone="sage">
          <SectionHeading title="Inside the clinic" action={<Link href="/gallery" className="text-link inline-flex min-h-11 items-center text-lg text-primary">View the gallery</Link>} className="mb-10 md:mb-14" />
          <ul className="grid gap-6 md:grid-cols-2">
            {clinic.photos.slice(0, 4).map((photo) => (
              <li key={photo.src}>
                <ImageContainer src={photo.src} alt={photo.alt} caption={photo.caption} sizes="(min-width: 768px) 46vw, 92vw" />
              </li>
            ))}
          </ul>
        </Section>
      )}

      {clinic.technology.length > 0 && (
        <Section>
          <SectionHeading title="Equipment at the clinic" />
          <dl className="mt-10 grid gap-10 md:grid-cols-2">
            {clinic.technology.map((t) => (
              <div key={t.name}>
                <dt className="font-heading text-2xl">{t.name}</dt>
                <dd className="mt-2 text-muted-foreground">{t.description}</dd>
              </div>
            ))}
          </dl>
        </Section>
      )}

      <Location />
      <BookingCta title="Come in and ask us anything" />
    </>
  );
}
