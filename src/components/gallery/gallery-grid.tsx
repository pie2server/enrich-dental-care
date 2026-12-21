"use client";

import { ArrowLeft, ArrowRight, X } from "lucide-react";
import Image, { type StaticImageData } from "next/image";
import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { GalleryViewer } from "./gallery-viewer";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";

export type GalleryItem = { src: StaticImageData | string; width: number; height: number; alt: string; caption: string };

const blur = (src: GalleryItem["src"]) => (typeof src === "string" ? "empty" : "blur");

/** Thumbnails that open a full-screen viewer. Arrow keys or a swipe move, Escape closes, focus returns to the last image seen. */
export function GalleryGrid({ items }: { items: GalleryItem[] }) {
  // Counts past either end, so the viewer always slides the way you asked.
  const [position, setPosition] = useState(0);
  const [open, setOpen] = useState(false);
  const thumbs = useRef<(HTMLButtonElement | null)[]>([]);
  const move = (by: number) => setPosition((p) => p + by);
  const index = ((position % items.length) + items.length) % items.length;
  const current = items[index];

  return (
    <>
      <ul className="columns-1 gap-5 sm:columns-2 lg:columns-3">
        {items.map((item, i) => (
          <li key={item.caption} className="mb-5 break-inside-avoid">
            <button
              type="button"
              ref={(el) => {
                thumbs.current[i] = el;
              }}
              onClick={() => {
                setPosition(i);
                setOpen(true);
              }}
              aria-label={`Enlarge: ${item.caption}`}
              aria-haspopup="dialog"
              className="group block w-full cursor-pointer overflow-hidden rounded-sm bg-secondary"
            >
              <Image
                src={item.src}
                width={item.width}
                height={item.height}
                alt={item.alt}
                placeholder={blur(item.src)}
                sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 92vw"
                className="h-auto w-full"
              />
            </button>
            <p className="mt-2.5 text-muted-foreground">{item.caption}</p>
          </li>
        ))}
      </ul>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent
          data-lenis-prevent
          showCloseButton={false}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") move(1);
            if (e.key === "ArrowLeft") move(-1);
          }}
          onCloseAutoFocus={(e) => {
            e.preventDefault();
            thumbs.current[index]?.focus();
          }}
          className="tone-deep flex h-svh overflow-hidden bg-primary-deep text-primary-foreground w-screen max-w-none flex-col gap-0 rounded-none p-0 text-base ring-0 sm:max-w-none"
        >
          <GalleryViewer items={items} position={position} onMove={move} />
          <div className="flex items-center justify-between gap-5 border-t bg-primary-deep px-gutter py-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
            {/* Room for a two-line caption, so the picture never shifts. */}
            <div aria-live="polite" aria-atomic className="min-h-[4.75rem] content-center sm:min-h-0">
              <DialogTitle className="text-xl leading-tight md:text-2xl">{current.caption}</DialogTitle>
              <DialogDescription className="mt-1 text-base">
                Image {index + 1} of {items.length}
              </DialogDescription>
            </div>
            <div className="flex shrink-0 gap-2">
              {items.length > 1 && (
                <>
                  <Button variant="outline-light" size="icon" aria-label="Previous image" onClick={() => move(-1)}>
                    <ArrowLeft aria-hidden />
                  </Button>
                  <Button variant="outline-light" size="icon" aria-label="Next image" onClick={() => move(1)}>
                    <ArrowRight aria-hidden />
                  </Button>
                </>
              )}
              <DialogClose asChild>
                <Button variant="light" size="icon" aria-label="Close">
                  <X aria-hidden />
                </Button>
              </DialogClose>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
