import { cn } from "@/lib/utils";

/** Heading with optional lead text (children) and an optional link or button. */
export function SectionHeading({ title, id, action, className, children }: { title: string; id?: string; action?: React.ReactNode; className?: string; children?: React.ReactNode }) {
  return (
    <div className={cn("flex flex-wrap items-end self-start justify-between gap-6", className)}>
      <div>
        <h2 id={id} className="max-w-[20ch]">{title}</h2>
        {children && <div className="lead mt-5 max-w-xl">{children}</div>}
      </div>
      {action}
    </div>
  );
}
