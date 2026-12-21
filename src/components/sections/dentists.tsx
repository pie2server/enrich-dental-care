import { ImageContainer } from "@/components/ui/image-container";
import { clinic } from "@/config/clinic";
import { SectionHeading } from "./section-heading";
import { Section } from "./section";

/** Renders nothing until real profiles are added to src/config/clinic.ts. */
export function Dentists() {
  if (!clinic.dentists.length) return null;
  return (
    <Section>
        <SectionHeading title="Who you will see" />
        <ul className="mt-12 grid gap-x-10 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {clinic.dentists.map((d) => (
            <li key={d.name}>
              <ImageContainer src={d.photo} alt={`Portrait of ${d.name}`} ratio="portrait" sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw" />
              <h3 className="mt-5">{d.name}</h3>
              <p className="text-muted-foreground">{d.role}, {d.qualifications.join(", ")}</p>
              {d.registration && <p className="text-sm text-muted-foreground">Registration {d.registration}</p>}
              <p className="mt-3">{d.bio}</p>
            </li>
          ))}
        </ul>
    </Section>
  );
}
