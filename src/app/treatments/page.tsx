import { Phone } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import { CtaStrip } from "@/components/sections/cta-strip";
import { TreatmentList } from "@/components/treatments/treatment-list";
import { Button } from "@/components/ui/button";
import { clinic } from "@/config/clinic";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Dental treatment guides",
  description: "Plain-language guides to common dental treatments, from check-ups and fillings to implants and braces, from Enrich Dental Care in Nizampet, Hyderabad.",
  path: "/treatments",
});

export default function TreatmentsPage() {
  return (
    <>
      <div className="tone-green">
        <Container className="grid items-end gap-6 pt-36 pb-14 md:pt-48 md:pb-20 lg:grid-cols-[1.35fr_1fr] xl:gap-24">
          <h1 className="rise type-display max-w-[9ch]">Treatment guides</h1>
          <p className="lead max-w-xl">What each treatment is for, what usually happens, and what to ask. Call the clinic to check which treatments are offered.</p>
        </Container>
      </div>
      <div className="wrap py-14 md:py-24">
        <TreatmentList />
      </div>
      <CtaStrip title="Not sure which one you need?">
        <Button asChild>
          <Link href="/book-appointment">Book an appointment</Link>
        </Button>
        <Button asChild variant="outline">
          <a href={clinic.phone.href}>
            <Phone aria-hidden /> {clinic.phone.display}
          </a>
        </Button>
      </CtaStrip>
    </>
  );
}
