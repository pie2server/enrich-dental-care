"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { isCurrent, navigation } from "@/config/navigation";

export function DesktopNav() {
  const pathname = usePathname();
  return (
    <nav aria-label="Main" className="hidden lg:block">
      <ul className="flex items-center gap-7">
        {navigation.map(({ href, label }) => (
          <li key={href}>
            <Link
              href={href}
              aria-current={isCurrent(pathname, href) ? "page" : undefined}
              className="relative flex h-11 items-center after:absolute after:inset-x-0 after:bottom-2 after:h-px after:origin-right after:scale-x-0 after:bg-brass after:transition-transform after:duration-300 after:ease-out-soft hover:after:origin-left hover:after:scale-x-100 aria-[current=page]:after:scale-x-100"
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
