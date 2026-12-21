import { ModelExplorer } from "@/components/3d/model-explorer";
import { clinic } from "@/config/clinic";
import { Section } from "./section";
import { SectionHeading } from "./section-heading";

export function Technology() {
  return (
    <Section tone="deep">
      <SectionHeading title="Modern dentistry, made visible" className="mb-12 md:mb-16">
        <p>Take apart a tooth, an implant and a crown to see how each one works. These are illustrations, not the clinic’s own equipment.</p>
      </SectionHeading>
      <ModelExplorer />
      {clinic.technology.length > 0 && (
        <div className="mt-20">
          <h3 className="text-3xl md:text-4xl">Equipment at the clinic</h3>
          <dl className="mt-8 grid gap-x-10 gap-y-8 md:grid-cols-2">
            {clinic.technology.map(({ name, description }) => (
              <div key={name} className="border-t pt-5">
                <dt className="font-medium">{name}</dt>
                <dd className="mt-1 text-muted-foreground">{description}</dd>
              </div>
            ))}
          </dl>
        </div>
      )}
    </Section>
  );
}
