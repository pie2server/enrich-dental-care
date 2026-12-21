// Temporary: for design review only. Delete this folder, and its entry in tests/e2e/site.spec.ts, once approved.
import { Phone } from "lucide-react";
import { notFound } from "next/navigation";
import { Logo } from "@/components/layout/logo";
import { BookingCta } from "@/components/sections/booking-cta";
import { PageHeader } from "@/components/sections/page-header";
import { Section, SplitSection } from "@/components/sections/section";
import { SectionHeading } from "@/components/sections/section-heading";
import { ServiceCard } from "@/components/treatments/service-card";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardTitle } from "@/components/ui/card";
import { ImageContainer } from "@/components/ui/image-container";
import { stills } from "@/config/images";
import { treatments } from "@/config/treatments";
import { pageMetadata } from "@/lib/metadata";
import { isIndexable } from "@/lib/site";

export const metadata = pageMetadata({ title: "Style guide", description: "Design system preview for review.", path: "/style-guide", index: false });

const colours = [
  { name: "Ivory", hex: "#F7F7F2", swatch: "bg-background", use: "Page" },
  { name: "Forest green", hex: "#174C43", swatch: "bg-primary", use: "Hero, buttons, links" },
  { name: "Deep green", hex: "#0F362F", swatch: "bg-primary-deep", use: "Footer, button hover" },
  { name: "Muted sage", hex: "#DCE9E3", swatch: "bg-secondary", use: "Tinted sections" },
  { name: "Champagne", hex: "#B99B70", swatch: "bg-brass", use: "Rules and the logo mark. Never text on ivory" },
  { name: "Ink", hex: "#252D2A", swatch: "bg-foreground", use: "Text" },
  { name: "Soft ink", hex: "#53605B", swatch: "bg-muted-foreground", use: "Supporting text" },
  { name: "White", hex: "#FFFFFF", swatch: "bg-card", use: "Cards, form fields" },
];

const type = [
  { label: "Display, 48 to 108px", className: "type-display font-heading leading-[1.02] tracking-[-0.015em]", text: "A healthier smile" },
  { label: "Title, 44 to 84px", className: "font-heading text-(length:--type-title) leading-[1.02] tracking-[-0.015em]", text: "Dental implants" },
  { label: "Heading, 34 to 56px", className: "font-heading text-(length:--type-heading) leading-[1.08] tracking-[-0.01em]", text: "What usually happens" },
  { label: "Subheading, 24px", className: "font-heading text-(length:--type-subheading) leading-tight", text: "Plain explanations first" },
  { label: "Lead, 18 to 20px", className: "lead", text: "Supporting text that introduces a section." },
  { label: "Body, 16px", className: "", text: "Everyday reading text, set in DM Sans with comfortable line spacing." },
  { label: "Label, 16px medium", className: "type-label", text: "Visit or call" },
];

const buttons = [
  { label: "Primary", variant: "default", light: "light" },
  { label: "Secondary", variant: "outline", light: "outline-light" },
] as const;

const cards = [
  { variant: "surface", title: "Surface", text: "White with a soft shadow. The default, for linked content." },
  { variant: "tinted", title: "Tinted", text: "Sage. For notes and supporting information." },
  { variant: "outline", title: "Outline", text: "A hairline only. For quiet groups on any background." },
  { variant: "green", title: "Green", text: "For the one card that matters most on a page." },
] as const;

const breakpoints = [
  { name: "Phone", range: "Up to 639px", active: "sm:hidden" },
  { name: "Large phone", range: "640 to 767px", active: "max-sm:hidden md:hidden" },
  { name: "Tablet", range: "768 to 1023px", active: "max-md:hidden lg:hidden" },
  { name: "Laptop", range: "1024 to 1279px", active: "max-lg:hidden xl:hidden" },
  { name: "Desktop", range: "1280px and up", active: "max-xl:hidden" },
];

export default function StyleGuidePage() {
  if (isIndexable) notFound(); // never served on the real domain
  return (
    <>
      <PageHeader title="Style guide">
        <p>A temporary page for checking the design system. The header and footer on this page are the real ones.</p>
      </PageHeader>

      <Section className="pt-0">
        <SectionHeading title="Colour" className="mb-10" />
        <ul className="grid grid-cols-2 gap-x-5 gap-y-9 md:grid-cols-4">
          {colours.map(({ name, hex, swatch, use }) => (
            <li key={name}>
              <div className={`h-28 rounded-sm border ${swatch}`} />
              <p className="mt-3 font-medium">{name}</p>
              <p className="text-muted-foreground">{hex}</p>
              <p className="text-muted-foreground">{use}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section className="pt-0">
        <SectionHeading title="Typography" className="mb-10" />
        <dl>
          {type.map(({ label, className, text }) => (
            <div key={label} className="grid gap-2 border-t py-7 md:grid-cols-[14rem_1fr] md:items-baseline md:gap-8">
              <dt className="text-muted-foreground">{label}</dt>
              <dd className={className}>{text}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <SplitSection tone="sage" heading={<SectionHeading title="Spacing and widths" />}>
        <dl>
          {[
            ["Page width", "1344px at most"],
            ["Side margins", "20px, then 40px from 768px"],
            ["Section spacing", "80px, then 128px from 768px"],
            ["Corners", "4, 6, 8 and 12px"],
          ].map(([name, value]) => (
            <div key={name} className="flex flex-wrap justify-between gap-x-6 border-t border-primary/25 py-4">
              <dt className="font-medium">{name}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        <h3 className="mt-12 mb-4">Breakpoints</h3>
        <ul>
          {breakpoints.map(({ name, range, active }) => (
            <li key={name} className="flex flex-wrap justify-between gap-x-6 border-t border-primary/25 py-4">
              <span className="font-medium">
                {name} <span className={`font-normal text-primary ${active}`}>(showing now)</span>
              </span>
              <span>{range}</span>
            </li>
          ))}
        </ul>
      </SplitSection>

      <Section>
        <SectionHeading title="Logo and buttons" className="mb-10" />
        <div className="grid gap-5 lg:grid-cols-2">
          {(["outline", "green"] as const).map((surface) => (
            <Card key={surface} variant={surface}>
              <CardContent className="space-y-9">
                <Logo className={surface === "outline" ? "text-primary" : undefined} />
                {buttons.map(({ label, variant, light }) => {
                  const v = surface === "green" ? light : variant;
                  return (
                    <div key={label}>
                      <p className="mb-3 text-muted-foreground">{label}: {v}</p>
                      <div className="flex flex-wrap items-center gap-3">
                        <Button variant={v}>{label}</Button>
                        <Button variant={v} size="sm">Small</Button>
                        <Button variant={v}><Phone aria-hidden /> With icon</Button>
                        <Button variant={v} disabled>Disabled</Button>
                      </div>
                    </div>
                  );
                })}
              </CardContent>
            </Card>
          ))}
        </div>
      </Section>

      <Section className="pt-0">
        <SectionHeading title="Cards" className="mb-10" />
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {cards.map(({ variant, title, text }) => (
            <Card key={variant} variant={variant}>
              <CardContent>
                <CardTitle>{title}</CardTitle>
                <CardDescription>{text}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </Section>

      <Section tone="sage">
        <SectionHeading title="Service cards" className="mb-10">General guides. The clinic has not yet confirmed which treatments it offers.</SectionHeading>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {treatments.slice(0, 6).map((t) => (
            <li key={t.slug}><ServiceCard treatment={t} /></li>
          ))}
        </ul>
      </Section>

      <Section>
        <SectionHeading title="Image containers" className="mb-10" />
        <div className="grid items-start gap-5 md:grid-cols-[1fr_1.6fr]">
          <ImageContainer src={stills.crown.src} alt={stills.crown.alt} ratio="portrait" sizes="(min-width: 768px) 36vw, 92vw" caption="Portrait, 4:5" />
          <ImageContainer src={stills.implant.src} alt={stills.implant.alt} sizes="(min-width: 768px) 56vw, 92vw" caption="Landscape, 4:3" />
        </div>
        <div className="mt-10">
          <ImageContainer src={stills.arch.src} alt={stills.arch.alt} ratio="wide" sizes="(min-width: 1344px) 1264px, 94vw" caption="Wide, 21:9. Becomes 4:3 on phones" />
        </div>
      </Section>

      {(["ivory", "sage", "green", "deep"] as const).map((tone) => (
        <SplitSection key={tone} tone={tone} className="border-t" heading={<SectionHeading title={`Section, ${tone}`} />}>
          <p className="lead">Supporting text and rules change colour to suit the background.</p>
          <p className="mt-6 border-t pt-6">Heading on the left, content on the right. They stack below 1024px.</p>
        </SplitSection>
      ))}

      <BookingCta />
    </>
  );
}
