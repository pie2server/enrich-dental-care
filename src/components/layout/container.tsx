import { cn } from "@/lib/utils";

/** Page width and side margins. */
export function Container({ as: Tag = "div", className, ...props }: React.ComponentProps<"div"> & { as?: "div" | "header" | "nav" }) {
  return <Tag className={cn("wrap", className)} {...props} />;
}
