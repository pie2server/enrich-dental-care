import { Container } from "@/components/layout/container";
import { Reveal } from "@/components/animation/reveal";

/** A quiet closing call to action, for pages where the full green banner would repeat itself. */
export function CtaStrip({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="tone-ivory border-t">
      <Container>
        <Reveal className="flex flex-col gap-8 py-16 md:flex-row md:items-center md:justify-between md:py-24">
          <h2 className="max-w-[18ch]">{title}</h2>
          <div className="flex flex-wrap gap-3">{children}</div>
        </Reveal>
      </Container>
    </section>
  );
}
