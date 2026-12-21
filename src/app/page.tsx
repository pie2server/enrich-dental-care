import { Hero } from "@/components/hero/hero";
import { BookingCta } from "@/components/sections/booking-cta";
import { ClinicGallery } from "@/components/sections/clinic-gallery";
import { Dentists } from "@/components/sections/dentists";
import { Faq } from "@/components/sections/faq";
import { Intro } from "@/components/sections/intro";
import { Location } from "@/components/sections/location";
import { Reviews } from "@/components/sections/reviews";
import { Technology } from "@/components/sections/technology";
import { WhyChoose } from "@/components/sections/why-choose";
import { TreatmentList } from "@/components/treatments/treatment-list";
import { seo } from "@/config/clinic";
import { pageMetadata } from "@/lib/metadata";

export const metadata = { ...pageMetadata({ ...seo, path: "/" }), title: { absolute: seo.title } };

/** Dentists and Reviews render nothing until verified details are added to src/config/clinic.ts. */
export default function HomePage() {
  return (
    <>
      <Hero />
      <Intro />

      <section className="section pt-0 md:pt-0">
        <div className="wrap">
          <div className="mb-12 grid items-end gap-6 md:mb-16 lg:grid-cols-[1.35fr_1fr] xl:gap-24">
            <h2 className="max-w-[18ch]">Understand a treatment before you choose it</h2>
            <p className="text-lg text-muted-foreground">These are general guides. Call the clinic to check which treatments are offered.</p>
          </div>
          <TreatmentList />
        </div>
      </section>

      <WhyChoose />
      <Dentists />
      <Technology />
      <ClinicGallery />
      <Reviews />
      <Faq />
      <BookingCta />
      <Location />
    </>
  );
}
