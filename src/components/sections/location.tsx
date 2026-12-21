import { ArrowUpRight } from "lucide-react";
import { OpeningHoursList } from "@/components/layout/opening-hours";
import { Button } from "@/components/ui/button";
import { clinic } from "@/config/clinic";
import { MapEmbed } from "./map-embed";
import { SectionHeading } from "./section-heading";
import { Section } from "./section";

export function ClinicDetails({ heading: Heading = "h3" }: { heading?: "h2" | "h3" }) {
  return (
    <div className="grid gap-10 sm:grid-cols-2">
      <div>
        <Heading className="text-2xl">Address</Heading>
        <address className="mt-4 text-lg leading-relaxed text-muted-foreground not-italic">
          {clinic.address.lines.map((line) => (
            <span key={line} className="block">{line}</span>
          ))}
        </address>
        <Button asChild variant="outline" className="mt-6">
          <a href={clinic.mapsUrl} target="_blank" rel="noopener noreferrer">
            Get directions <ArrowUpRight aria-hidden />
            <span className="sr-only">(opens Google Maps)</span>
          </a>
        </Button>
      </div>
      <div>
        <Heading className="text-2xl">Phone</Heading>
        <a href={clinic.phone.href} className="text-link mt-4 inline-block text-lg text-primary">{clinic.phone.display}</a>
        {clinic.email && <a href={`mailto:${clinic.email}`} className="text-link mt-2 block text-lg text-primary">{clinic.email}</a>}
        <Heading className="mt-8 text-2xl">Opening hours</Heading>
        {clinic.openingHours ? <OpeningHoursList className="mt-4 text-muted-foreground" /> : <p className="mt-4 text-muted-foreground">Please call to check today’s hours before you travel.</p>}
      </div>
    </div>
  );
}

export function Location() {
  return (
    <Section>
      <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
        <div>
          <SectionHeading title="Opposite Mithra Hills Arch, Nizampet" className="mb-10 md:mb-14" />
          <ClinicDetails />
        </div>
        <MapEmbed />
      </div>
    </Section>
  );
}
