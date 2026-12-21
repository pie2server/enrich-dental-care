import Link from "next/link";
import { GalleryGrid, type GalleryItem } from "@/components/gallery/gallery-grid";
import { CtaStrip } from "@/components/sections/cta-strip";
import { PageHeader } from "@/components/sections/page-header";
import { Button } from "@/components/ui/button";
import { clinic } from "@/config/clinic";
import { stills } from "@/config/images";
import { pageMetadata } from "@/lib/metadata";

const hasPhotos = clinic.photos.length > 0;
const studies: GalleryItem[] = [stills.portrait, stills.macro, stills.section, stills.arch, stills.implant, stills.crown, stills.glass].map(({ src, alt, caption }) => ({ src, alt, caption, width: src.width, height: src.height }));

export const metadata = pageMetadata({
  title: "Gallery",
  description: hasPhotos ? "Photographs of Enrich Dental Care in Nizampet, Hyderabad." : "3D dental illustrations from Enrich Dental Care in Nizampet, Hyderabad.",
  path: "/gallery",
});

export default function GalleryPage() {
  return (
    <>
      <PageHeader title={hasPhotos ? "Inside the clinic" : "Teeth, studied closely"}>
        {!hasPhotos && <p>These are 3D illustrations made for this website. They are not photographs of the clinic, its equipment or its patients.</p>}
      </PageHeader>
      <div className="wrap space-y-20 pb-20 md:pb-32">
        {hasPhotos && <GalleryGrid items={clinic.photos} />}
        <section>
          {hasPhotos && <h2 className="mb-10">3D illustrations</h2>}
          <GalleryGrid items={studies} />
        </section>
      </div>
      <CtaStrip title="See the clinic for yourself">
        <Button asChild>
          <Link href="/book-appointment">Book an appointment</Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/contact">Find the clinic</Link>
        </Button>
      </CtaStrip>
    </>
  );
}
