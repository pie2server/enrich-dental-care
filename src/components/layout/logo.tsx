import { clinic } from "@/config/clinic";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("flex items-center gap-2.5 font-heading text-[1.375rem] leading-none whitespace-nowrap", className)}>
      <svg viewBox="0 0 32 32" className="size-7 text-brass" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" aria-hidden>
        <path d="M16 7c-2-1.2-4-2-6-2-3.600 0-6 2.700-6 6.300 0 2.900 1.200 4.700 1.900 7.500C6.700 22 6.800 27 9.200 27c2.700 0 2.200-7.500 6.800-7.500s4.100 7.500 6.800 7.500c2.400 0 2.500-5 3.300-8.200.7-2.800 1.900-4.600 1.900-7.500C28 7.700 25.600 5 22 5c-2 0-4 .8-6 2Z" />
      </svg>
      {clinic.name}
    </span>
  );
}
