import { Phone } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { clinic } from "@/config/clinic";
import { stills } from "@/config/images";
import { CtaSection } from "./cta-section";

/** Pass a treatment slug to have it already chosen in the form. */
export function BookingCta({ title = "Tell us when you would like to come in", treatment }: { title?: string; treatment?: string }) {
  return (
    <CtaSection
      title={title}
      image={stills.portrait}
      actions={
        <>
          <Button asChild variant="light">
            <Link href={treatment ? `/book-appointment?treatment=${treatment}` : "/book-appointment"}>Book an appointment</Link>
          </Button>
          <Button asChild variant="outline-light">
            <a href={clinic.phone.href}>
              <Phone aria-hidden /> {clinic.phone.display}
            </a>
          </Button>
        </>
      }
    >
      Send a preferred day and time. The clinic will contact you to check availability before anything is booked.
    </CtaSection>
  );
}
