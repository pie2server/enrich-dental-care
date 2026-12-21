import { Reveal } from "@/components/animation/reveal";
import { clinic } from "@/config/clinic";
import { SplitSection } from "./section";
import { SectionHeading } from "./section-heading";

// Only things this website or the address itself can show. Add clinic claims once the clinic confirms them.
const reasons = [
  { title: "Easy to find", text: "First floor on High Tension Line Road, directly opposite Mithra Hills Arch in Nizampet." },
  { title: "A person, not a booking robot", text: "Send a request and the clinic contacts you to agree a time. Nothing is booked automatically." },
  { title: "No medical forms online", text: "The request form asks for your contact details, the treatment you have in mind and a preferred time. Medical details can wait for the consultation." },
  { title: "Plain explanations first", text: "Our guides show what common treatments involve, with questions worth asking before you decide." },
];

export function WhyChoose() {
  return (
    <SplitSection tone="sage" heading={<SectionHeading title={`Why choose ${clinic.name}`} className="lg:sticky lg:top-28" />}>
      {reasons.map(({ title, text }) => (
        <Reveal key={title} className="border-t border-primary/25 py-9 first:border-0 first:pt-0 last:pb-0">
          <h3 className="text-3xl text-primary md:text-4xl">{title}</h3>
          <p className="mt-3 max-w-xl text-lg leading-relaxed">{text}</p>
        </Reveal>
      ))}
    </SplitSection>
  );
}
