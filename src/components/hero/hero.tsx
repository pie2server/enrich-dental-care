import Link from "next/link";
import { Button } from "@/components/ui/button";
import { HeroVisual } from "./hero-visual";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-primary text-primary-foreground">
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(60%_70%_at_72%_42%,#2a6a5d_0%,transparent_70%)]" />
      <div className="wrap grid min-h-[min(100svh,60rem)] content-center pt-24 pb-10 lg:grid-cols-[1.05fr_0.95fr] lg:pb-16">
        <div className="relative z-10 self-center">
          <h1 className="max-w-[12ch] type-display">
            <span className="rise block">A healthier smile starts with the right care</span>
          </h1>
          <p className="rise mt-6 max-w-md text-lg [animation-delay:90ms] leading-relaxed text-primary-foreground/85 md:mt-8 md:text-xl">
            Thoughtful dental care, modern treatments and a comfortable experience for every smile.
          </p>
          <div className="rise mt-8 flex flex-wrap gap-3 [animation-delay:180ms] md:mt-10">
            {/* Phones already have this button in the bar below. */}
            <Button asChild variant="light" className="max-sm:hidden">
              <Link href="/book-appointment">Book an appointment</Link>
            </Button>
            <Button asChild variant="outline-light">
              <Link href="/treatments">Explore treatments</Link>
            </Button>
          </div>
        </div>
        <HeroVisual />
      </div>
    </section>
  );
}
