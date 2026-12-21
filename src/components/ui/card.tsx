import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

const cardVariants = cva("relative flex flex-col overflow-hidden rounded-lg", {
  variants: {
    variant: {
      surface: "tone-surface shadow-soft",
      tinted: "tone-sage",
      outline: "border",
      green: "tone-green",
    },
  },
  defaultVariants: {
    variant: "surface",
  },
})

function Card({ className, variant, ...props }: React.ComponentProps<"div"> & VariantProps<typeof cardVariants>) {
  return <div data-slot="card" className={cn(cardVariants({ variant, className }))} {...props} />
}

function CardContent({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="card-content" className={cn("p-6 md:p-8", className)} {...props} />
}

function CardTitle({ className, ...props }: React.ComponentProps<"h3">) {
  return <h3 data-slot="card-title" className={className} {...props} />
}

function CardDescription({ className, ...props }: React.ComponentProps<"p">) {
  return <p data-slot="card-description" className={cn("mt-3 text-muted-foreground", className)} {...props} />
}

export { Card, CardContent, CardDescription, CardTitle }
