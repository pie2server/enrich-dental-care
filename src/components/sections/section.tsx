import { Container } from "@/components/layout/container";
import { cn } from "@/lib/utils";

const tones = { ivory: "tone-ivory", sage: "tone-sage", green: "tone-green", deep: "tone-deep" };

type SectionProps = Omit<React.ComponentProps<"section">, "title"> & { tone?: keyof typeof tones };

/** A full-width band with the standard spacing and page width. */
export function Section({ tone = "ivory", className, children, ...props }: SectionProps) {
  return (
    <section className={cn("section", tones[tone], className)} {...props}>
      <Container>{children}</Container>
    </section>
  );
}

/** Heading on the left, content on the right. Stacks below 1024px. */
export function SplitSection({ heading, children, ...props }: SectionProps & { heading: React.ReactNode }) {
  return (
    <Section {...props}>
      <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
        {heading}
        <div>{children}</div>
      </div>
    </Section>
  );
}
