import Link from "next/link";
import { notFound } from "next/navigation";
import { ModelParts } from "@/components/3d/model-parts";
import { ModelViewer } from "@/components/3d/model-viewer";
import { models } from "@/components/3d/models";
import { ParallaxImage } from "@/components/animation/parallax-image";
import { Reveal } from "@/components/animation/reveal";
import { BookingCta } from "@/components/sections/booking-cta";
import { Section } from "@/components/sections/section";
import { SectionHeading } from "@/components/sections/section-heading";
import { ServiceCard } from "@/components/treatments/service-card";
import { Button } from "@/components/ui/button";
import { clinic } from "@/config/clinic";
import { stills } from "@/config/images";
import { getTreatment, treatments } from "@/config/treatments";
import { breadcrumbs, JsonLd } from "@/lib/json-ld";
import { pageMetadata } from "@/lib/metadata";

export const dynamicParams = false;
export const generateStaticParams = () => treatments.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: PageProps<"/treatments/[slug]">) {
  const t = getTreatment((await params).slug);
  if (!t) return {};
  return pageMetadata({
    title: t.confirmed ? `${t.name} in Nizampet, Hyderabad` : `${t.name}: a guide`,
    description: `${t.summary} What usually happens and what to ask your dentist.`,
    path: `/treatments/${t.slug}`,
    index: t.confirmed,
  });
}

export default async function TreatmentPage({ params }: PageProps<"/treatments/[slug]">) {
  const { slug } = await params;
  const t = getTreatment(slug);
  if (!t) notFound();
  const image = stills[t.image];
  const related = treatments.filter((r) => t.related.includes(r.slug));

  return (
    <>
      <div className="wrap grid items-end gap-10 pt-32 pb-16 md:pt-44 lg:grid-cols-[1.2fr_1fr] lg:gap-20">
        <div className="lg:pb-8">
          <nav aria-label="Breadcrumb">
            <Link href="/treatments" className="text-link inline-block py-2 text-primary">All treatment guides</Link>
          </nav>
          <h1 className="rise mt-5">{t.name}</h1>
          <p className="lead mt-6 max-w-xl">{t.summary}</p>
          {!t.confirmed && (
            <p className="mt-8 max-w-xl border-l-2 border-brass pl-5">
              This is a general guide. Please call <a href={clinic.phone.href} className="text-link whitespace-nowrap">{clinic.phone.display}</a> to check whether the clinic offers this treatment.
            </p>
          )}
          <Button asChild className="mt-8">
            <Link href={`/book-appointment?treatment=${t.slug}`}>Book an appointment</Link>
          </Button>
        </div>
        <ParallaxImage src={image.src} alt={image.alt} focus={image.focus} sizes="(min-width: 1024px) 44vw, 92vw" className={image.src.height > image.src.width ? "aspect-[4/3] lg:aspect-[4/5]" : "aspect-[4/3]"} preload />
      </div>

      <section className="section pt-8 md:pt-16">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-24">
          <h2>What it is for</h2>
          <div className="lead space-y-5">
            {t.overview.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
      </section>

      {t.model && (
        <section className="section bg-secondary">
          <div className="wrap grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
            <ModelViewer id={t.model} className="mx-auto w-full max-w-xl" />
            <div>
              <h2 className="text-4xl md:text-5xl">{models[t.model].title}</h2>
              <p className="lead mt-5">{models[t.model].text}</p>
              <ModelParts id={t.model} />
              <p className="mt-5 text-sm text-muted-foreground">Illustration only. It does not show a real patient or predict a result.</p>
            </div>
          </div>
        </section>
      )}

      <section className="section">
        <div className="wrap">
          <h2>What usually happens</h2>
          <ol className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
            {t.steps.map(({ title, text }, i) => (
              <li key={title}>
                <Reveal delay={i * 0.08} className="h-full border-t-2 border-primary pt-6">
                  <h3>{title}</h3>
                  <p className="mt-3 text-muted-foreground">{text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section border-y">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-24">
          <h2 className="max-w-[10ch]">Questions worth asking</h2>
          <ul>
            {t.questions.map((q) => (
              <li key={q} className="border-t border-primary/25 py-6 font-heading text-2xl leading-snug first:border-0 first:pt-0 md:text-3xl">{q}</li>
            ))}
          </ul>
        </div>
      </section>

      <Section>
        <SectionHeading title="Related guides" className="mb-10 md:mb-14" />
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((r) => (
            <li key={r.slug}><ServiceCard treatment={r} /></li>
          ))}
        </ul>
      </Section>
      <BookingCta title={`Ask about ${t.name.toLowerCase()}`} treatment={t.slug} />
      <JsonLd data={breadcrumbs([{ name: "Treatments", path: "/treatments" }, { name: t.name, path: `/treatments/${t.slug}` }])} />
    </>
  );
}
