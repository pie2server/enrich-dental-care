import type { Metadata } from "next";
import { clinic } from "@/config/clinic";
import { isIndexable } from "./site";

export function pageMetadata({ title, description, path, index = true }: { title: string; description: string; path: string; index?: boolean }): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName: clinic.name, locale: "en_IN", type: "website", images: [{ url: "/images/og.jpg", width: 1200, height: 630, alt: "3D illustration of upper front teeth on a dark green background" }] },
    twitter: { card: "summary_large_image" },
    robots: { index: index && isIndexable, follow: isIndexable },
  };
}
