import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Card, CardContent, CardDescription, CardTitle } from "@/components/ui/card";
import { ImageContainer } from "@/components/ui/image-container";
import { stills } from "@/config/images";
import type { Treatment } from "@/types/clinic";

/** The whole card is one link. The image is decorative: the guide page describes it. */
export function ServiceCard({ treatment: { slug, name, summary, image } }: { treatment: Treatment }) {
  return (
    <Card className="group group/card h-full transition-[translate,box-shadow,scale] duration-300 ease-out-soft hover:-translate-y-1 hover:shadow-lift active:scale-[0.99] has-focus-visible:outline-2 has-focus-visible:outline-offset-3 has-focus-visible:outline-primary">
      <ImageContainer src={stills[image].src} focus={stills[image].focus} alt="" sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 92vw" className="rounded-none" />
      <CardContent className="flex flex-1 items-end justify-between gap-5 md:p-6">
        <div className="self-start">
          <CardTitle>
            <Link href={`/treatments/${slug}`} className="outline-none after:absolute after:inset-0">{name}</Link>
          </CardTitle>
          <CardDescription>{summary}</CardDescription>
        </div>
        <ArrowRight aria-hidden className="size-6 shrink-0 text-primary transition-transform duration-300 ease-out-soft group-hover:translate-x-1" />
      </CardContent>
    </Card>
  );
}
