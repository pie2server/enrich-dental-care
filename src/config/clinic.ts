import type { Dentist, GalleryPhoto, OpeningHours, Testimonial } from "@/types/clinic";

/**
 * Everything the site says about the clinic comes from here.
 * `null` or an empty list means "not confirmed": the site hides it instead of guessing.
 * See docs/CONTENT_REQUIREMENTS.md before filling anything in.
 */
export const clinic = {
  name: "Enrich Dental Care",
  address: {
    lines: ["First Floor, High Tension Line Road", "Opposite Mithra Hills Arch", "Nizampet, Hyderabad", "Telangana 500085"],
    street: "First Floor, High Tension Line Road, Opposite Mithra Hills Arch, Nizampet",
    locality: "Hyderabad",
    region: "Telangana",
    postalCode: "500085",
    country: "IN",
  },
  phone: { display: "063006 17213", href: "tel:+916300617213", e164: "+916300617213" },
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Enrich+Dental+Care+Nizampet+Hyderabad",
  mapsEmbedUrl: "https://www.google.com/maps?q=Enrich+Dental+Care+Nizampet+Hyderabad&output=embed",

  email: null as string | null,
  openingHours: null as OpeningHours[] | null,
  social: [] as { label: string; url: string }[],
  dentists: [] as Dentist[],
  testimonials: [] as Testimonial[],
  photos: [] as GalleryPhoto[],
  /** Equipment the clinic confirms it owns and uses. */
  technology: [] as { name: string; description: string }[],
};

export const seo = {
  title: "Enrich Dental Care | Dental clinic in Nizampet, Hyderabad",
  description:
    "Enrich Dental Care is a dental clinic in Nizampet, Hyderabad, opposite Mithra Hills Arch. Request an appointment online or call 063006 17213.",
};
