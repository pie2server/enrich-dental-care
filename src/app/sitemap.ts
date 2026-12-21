import type { MetadataRoute } from "next";
import { clinic } from "@/config/clinic";
import { treatments } from "@/config/treatments";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "/",
    "/about",
    "/treatments",
    "/gallery",
    "/contact",
    "/book-appointment",
    "/privacy-policy",
    ...(clinic.testimonials.length ? ["/reviews"] : []),
    ...treatments.filter((t) => t.confirmed).map((t) => `/treatments/${t.slug}`),
  ].map((path) => ({ url: `${siteUrl}${path === "/" ? "" : path}` }));
}
