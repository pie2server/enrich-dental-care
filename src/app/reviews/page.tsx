import { Phone } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import { CtaStrip } from "@/components/sections/cta-strip";
import { GoogleListingButton, TestimonialList } from "@/components/sections/reviews";
import { Button } from "@/components/ui/button";
import { clinic } from "@/config/clinic";
import { pageMetadata } from "@/lib/metadata";

const hasReviews = clinic.testimonials.length > 0;

export const metadata = pageMetadata({
  title: "Patient reviews",
  description: "How Enrich Dental Care in Nizampet, Hyderabad shares patient reviews, and where to find the clinic on Google Maps.",
  path: "/reviews",
  index: hasReviews,
});

const rules = [
  { title: "Real patients", text: "We publish a review only when it comes from someone who has visited the clinic." },
  { title: "With permission", text: "Nobody’s words or name appear here unless they have agreed to it." },
  { title: "In their own words", text: "Each review names its source, and links to the original where there is one." },
];

export default function ReviewsPage() {
  return (
    <>
      <div className="tone-sage">
        <Container className="grid gap-12 pt-36 pb-20 md:pt-48 md:pb-32 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <div className="self-start lg:sticky lg:top-32">
            <h1 className="rise max-w-[10ch]">{hasReviews ? "What patients say" : "Patient reviews"}</h1>
            <p className="lead mt-6 max-w-md">{hasReviews ? "Shared with each patient’s permission." : "There are no reviews on this page yet. For now, you can look up the clinic on Google Maps."}</p>
            <div className="mt-8">
              <GoogleListingButton />
            </div>
          </div>
          {hasReviews ? (
            <TestimonialList />
          ) : (
            <div>
              <h2>What we will publish</h2>
              <dl className="mt-10">
                {rules.map(({ title, text }) => (
                  <div key={title} className="border-t border-primary/25 py-7">
                    <dt className="font-heading text-2xl text-primary md:text-3xl">{title}</dt>
                    <dd className="mt-2 max-w-xl text-lg leading-relaxed">{text}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}
        </Container>
      </div>
      <CtaStrip title="Would you like to visit?">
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
