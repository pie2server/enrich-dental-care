import Image, { type StaticImageData } from "next/image"
import { cn } from "cn"

const ratios = {
  portrait: "aspect-[4/5]",
  landscape: "aspect-[4/3]",
  wide: "aspect-[4/3] md:aspect-[21/9]",
}

/** Fixed-ratio image, so nothing moves while it loads. */
export function ImageContainer({ src, alt, sizes, focus, ratio = "landscape", caption, className }: {
  src: StaticImageData | string
  alt: string
  sizes: string
  /** CSS object-position, for pictures whose subject is off centre. */
  focus?: string
  ratio?: keyof typeof ratios
  caption?: string
  className?: string
}) {
  const frame = (
    <div className={cn("relative overflow-hidden rounded-sm bg-secondary", ratios[ratio], className)}>
      <Image src={src} alt={alt} fill sizes={sizes} placeholder={typeof src === "string" ? "empty" : "blur"} style={{ objectPosition: focus }} className="object-cover transition-transform duration-700 ease-out-soft group-hover/card:scale-[1.04]" />
    </div>
  )
  if (!caption) return frame
  return (
    <figure>
      {frame}
      <figcaption className="mt-3 text-muted-foreground">{caption}</figcaption>
    </figure>
  )
}
