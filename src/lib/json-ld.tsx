import { clinic } from "@/config/clinic";
import { siteUrl } from "./site";

export const clinicJsonLd = {
  "@context": "https://schema.org",
  "@type": "Dentist",
  "@id": `${siteUrl}/#clinic`,
  name: clinic.name,
  url: siteUrl,
  telephone: clinic.phone.e164,
  email: clinic.email ?? undefined,
  hasMap: clinic.mapsUrl,
  address: {
    "@type": "PostalAddress",
    streetAddress: clinic.address.street,
    addressLocality: clinic.address.locality,
    addressRegion: clinic.address.region,
    postalCode: clinic.address.postalCode,
    addressCountry: clinic.address.country,
  },
  openingHoursSpecification: clinic.openingHours?.map(({ days, opens, closes }) => ({ "@type": "OpeningHoursSpecification", dayOfWeek: days, opens, closes })),
  sameAs: clinic.social.length ? clinic.social.map((s) => s.url) : undefined,
};

export const breadcrumbs = (items: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map(({ name, path }, i) => ({ "@type": "ListItem", position: i + 1, name, item: `${siteUrl}${path}` })),
});

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
