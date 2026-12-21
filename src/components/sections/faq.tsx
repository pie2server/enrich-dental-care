import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { faqs } from "@/config/faq";
import { SectionHeading } from "./section-heading";
import { SplitSection } from "./section";

export function Faq() {
  return (
    <SplitSection heading={<SectionHeading title="Before you visit" />}>
        <Accordion type="single" collapsible>
          {faqs.map(({ q, a }) => (
            <AccordionItem key={q} value={q}>
              <AccordionTrigger>{q}</AccordionTrigger>
              <AccordionContent>{a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
    </SplitSection>
  );
}
