"use client";

import { Phone } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { clinic } from "@/config/clinic";

/** Keeps calling and booking within thumb reach on phones. */
export function MobileActions() {
  if (usePathname() === "/book-appointment") return null;
  return (
    <nav aria-label="Quick actions" className="sticky bottom-0 z-30 grid grid-cols-[auto_1fr] gap-2 border-t bg-background p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:hidden">
      <Button asChild variant="outline" className="max-[22rem]:px-4">
        <a href={clinic.phone.href}>
          <Phone aria-hidden /> Call
        </a>
      </Button>
      <Button asChild className="max-[22rem]:px-4">
        <Link href="/book-appointment">Book an appointment</Link>
      </Button>
    </nav>
  );
}
