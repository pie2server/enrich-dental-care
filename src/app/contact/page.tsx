import Link from "next/link";
import { Container } from "@/components/layout/container";
import { CtaStrip } from "@/components/sections/cta-strip";
import { Faq } from "@/components/sections/faq";
import { ClinicDetails } from "@/components/sections/location";
import { MapEmbed } from "@/components/sections/map-embed";
import { Button } from "@/components/ui/button";
import { clinic } from "@/config/clinic";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Contact and directions",
  description: "Address, phone number and directions for Enrich Dental Care, opposite Mithra Hills Arch in Nizampet, Hyderabad 500085.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <Container className="grid gap-12 pt-36 md:pt-44 lg:grid-cols-2 lg:gap-20">
        <div>
          <h1 className="rise max-w-[12ch]">Visit or call the clinic</h1>
          <p className="lead mt-6">For pain, swelling or anything urgent, call.</p>
          <a href={clinic.phone.href} className="text-link mt-3 inline-block py-2 font-heading text-4xl whitespace-nowrap text-primary md:text-6xl">
            <span className="sr-only">Call </span>
            {clinic.phone.display}
          </a>
          <div className="mt-12 border-t pt-10">
            <ClinicDetails heading="h2" />
          </div>
        </div>
        <MapEmbed />
      </Container>
      <Faq />
      <CtaStrip title="Prefer to write? Send a preferred day and time">
        <Button asChild>
          <Link href="/book-appointment">Book an appointment</Link>
        </Button>
      </CtaStrip>
    </>
  );
}
