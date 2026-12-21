"use client";

import { Menu, Phone } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { clinic } from "@/config/clinic";
import { isCurrent, navigation } from "@/config/navigation";
import { Logo } from "./logo";

export function MobileNav() {
  const pathname = usePathname();
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" aria-label="Open menu" className="lg:hidden">
          <Menu className="size-6" />
        </Button>
      </SheetTrigger>
      <SheetContent data-lenis-prevent className="bg-primary text-primary-foreground data-[side=right]:w-full data-[side=right]:sm:max-w-md">
        <div className="flex h-18 items-center px-5">
          <SheetTitle className="text-primary-foreground">
            <Logo />
          </SheetTitle>
        </div>
        <SheetDescription className="sr-only">Site menu</SheetDescription>
        <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-5">
          <ul>
            {navigation.map(({ href, label }, i) => (
              <li key={href} className="rise border-b border-primary-foreground/15" style={{ animationDelay: `${80 + i * 45}ms` }}>
                <SheetClose asChild>
                  <Link href={href} aria-current={isCurrent(pathname, href) ? "page" : undefined} className="flex py-4 font-heading text-3xl transition-colors active:text-brass aria-[current=page]:text-brass">
                    {label}
                  </Link>
                </SheetClose>
              </li>
            ))}
          </ul>
        </nav>
        <div className="grid gap-3 p-5">
          <SheetClose asChild>
            <Button asChild variant="light">
              <Link href="/book-appointment">Book an appointment</Link>
            </Button>
          </SheetClose>
          <Button asChild variant="outline-light">
            <a href={clinic.phone.href}>
              <Phone aria-hidden /> Call {clinic.phone.display}
            </a>
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}
