"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { clinic } from "@/config/clinic";

/** Google Maps loads only on request, so it costs nothing and sets no cookies until then. */
export function MapEmbed() {
  const [open, setOpen] = useState(false);
  return (
    <div className="tone-sage relative aspect-[4/5] overflow-hidden rounded-sm sm:aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[28rem]">
      {open ? (
        <iframe src={clinic.mapsEmbedUrl} title={`Google map showing ${clinic.name}`} referrerPolicy="strict-origin-when-cross-origin" className="absolute inset-0 h-full w-full border-0" />
      ) : (
        <div className="flex h-full flex-col items-start justify-end p-6 md:p-10">
          <p className="max-w-[16ch] font-heading text-3xl leading-tight md:text-4xl">High Tension Line Road, Nizampet</p>
          <Button className="mt-6" onClick={() => setOpen(true)}>
            Show the map
          </Button>
          <p className="mt-3 text-muted-foreground">Loads Google Maps, which may set cookies.</p>
        </div>
      )}
    </div>
  );
}
