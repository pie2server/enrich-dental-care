"use client";

import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { stills } from "@/config/images";
import { treatments } from "@/config/treatments";
import { cn } from "@/lib/utils";

const used = [...new Set(treatments.map((t) => t.image))];

export function TreatmentList() {
  const [active, setActive] = useState(treatments[0].image);
  return (
    <div className="grid gap-16 lg:grid-cols-[1.35fr_1fr] xl:gap-24">
      <ul className="border-t">
        {treatments.map(({ slug, name, summary, image }) => (
          <li key={slug} className="border-b">
            <Link
              href={`/treatments/${slug}`}
              onPointerEnter={() => setActive(image)}
              onFocus={() => setActive(image)}
              className="group grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-1 py-5 -outline-offset-2 transition-colors active:bg-secondary md:py-7"
            >
              <span className="font-heading text-[1.75rem] leading-tight transition-colors duration-300 ease-out-soft group-hover:text-primary md:text-4xl">{name}</span>
              <ArrowRight aria-hidden className="row-span-2 size-6 text-primary transition-transform duration-300 ease-out-soft group-hover:translate-x-1" />
              <span className="text-muted-foreground">{summary}</span>
            </Link>
          </li>
        ))}
      </ul>
      {/* Decorative: each guide page carries the described image. */}
      <div aria-hidden className="relative hidden lg:block">
        <div className="sticky top-28 aspect-[4/5] overflow-hidden rounded-sm bg-secondary">
          {used.map((key) => (
            <Image key={key} src={stills[key].src} alt="" fill sizes="36vw" className={cn("object-cover transition-[opacity,scale] duration-700 ease-out-soft", active === key ? "opacity-100" : "scale-[1.04] opacity-0")} />
          ))}
        </div>
      </div>
    </div>
  );
}
