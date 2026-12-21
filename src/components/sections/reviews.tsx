import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { clinic } from "@/config/clinic";
import { SectionHeading } from "./section-heading";
import { Section } from "./section";

export function GoogleListingButton() {
  return (
    <Button asChild variant="outline">
      <a href={clinic.mapsUrl} target="_blank" rel="noopener noreferrer">
        Find us on Google Maps <ArrowUpRight aria-hidden />
      </a>
    </Button>
  );
}

export function TestimonialList() {
  return (
    <ul className="grid gap-12 md:grid-cols-2">
      {clinic.testimonials.map((t) => (
        <li key={t.quote} className="border-t pt-8">
          <blockquote className="font-heading text-2xl leading-snug md:text-3xl">“{t.quote}”</blockquote>
          <p className="mt-5 text-muted-foreground">
            {t.name}, {t.url ? <a href={t.url} className="text-link">{t.source} review</a> : `${t.source} review`}
          </p>
        </li>
      ))}
    </ul>
  );
}

/** Renders nothing until genuine reviews are added to src/config/clinic.ts. */
export function Reviews() {
  if (!clinic.testimonials.length) return null;
  return (
    <Section tone="sage">
      <SectionHeading title="What patients say" className="mb-12" />
      <TestimonialList />
    </Section>
  );
}
