"use client";

import { Phone } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { clinic } from "@/config/clinic";
import { cn } from "@/lib/utils";
import { Container } from "./container";
import { DesktopNav } from "./desktop-nav";
import { Logo } from "./logo";
import { MobileNav } from "./mobile-nav";

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  // These pages open on green.
  const onGreen = (pathname === "/" || pathname === "/treatments") && !scrolled;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 border-b transition-colors duration-300",
        onGreen ? "border-transparent text-primary-foreground" : "border-border bg-background text-foreground",
      )}
    >
      <Container className="flex h-18 items-center justify-between gap-6">
        <Link href="/" aria-label={`${clinic.name}, home`} className={cn("flex min-h-11 items-center", !onGreen && "text-primary")}>
          <Logo />
        </Link>
        <DesktopNav />
        <div className="flex items-center gap-2 xl:gap-6">
          <a href={clinic.phone.href} aria-label={`Call ${clinic.phone.display}`} className="hidden h-11 items-center gap-2 font-medium whitespace-nowrap tabular-nums hover:underline hover:decoration-brass hover:underline-offset-[0.35em] xl:flex">
            <Phone aria-hidden className="size-4" /> {clinic.phone.display}
          </a>
          <Button asChild size="sm" variant={onGreen ? "light" : "default"} className="hidden sm:inline-flex">
            <Link href="/book-appointment">Book an appointment</Link>
          </Button>
          <MobileNav />
        </div>
      </Container>
    </header>
  );
}
