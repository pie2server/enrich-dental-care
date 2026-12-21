import Link from "next/link";
import { clinic } from "@/config/clinic";
import { navigation } from "@/config/navigation";
import { treatments } from "@/config/treatments";
import { cn } from "@/lib/utils";
import { Container } from "./container";
import { Logo } from "./logo";
import { OpeningHoursList } from "./opening-hours";

const explore = [...navigation, { label: "Book an appointment", href: "/book-appointment" }];
const guides = treatments.map(({ slug, name }) => ({ label: name, href: `/treatments/${slug}` }));
const target = "inline-flex min-h-11 items-center";

function FooterLinks({ title, links, className }: { title: string; links: { label: string; href: string }[]; className?: string }) {
  return (
    <nav aria-label={title}>
      <h2 className="type-label">{title}</h2>
      <ul className={cn("mt-2 text-muted-foreground", className)}>
        {links.map(({ href, label }) => (
          <li key={href}>
            <Link href={href} className={`${target} transition-colors hover:text-primary-foreground`}>{label}</Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function SiteFooter() {
  return (
    <footer className="tone-deep">
      <Container className="grid gap-x-20 gap-y-14 py-16 md:py-24 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <Logo />
          <a href={clinic.phone.href} className="mt-8 inline-flex min-h-11 items-center font-heading text-4xl whitespace-nowrap underline decoration-transparent decoration-1 underline-offset-[0.2em] transition-[text-decoration-color] hover:decoration-brass md:text-5xl">
            <span className="sr-only">Call </span>
            {clinic.phone.display}
          </a>
          <address className="mt-5 text-muted-foreground not-italic">
            {clinic.address.lines.map((line) => (
              <span key={line} className="block">{line}</span>
            ))}
            {clinic.email && <a href={`mailto:${clinic.email}`} className={`${target} text-primary-foreground`}>{clinic.email}</a>}
          </address>
          <a href={clinic.mapsUrl} target="_blank" rel="noopener noreferrer" className={`text-link mt-2 ${target}`}>Get directions<span className="sr-only"> (opens Google Maps)</span></a>
          <OpeningHoursList className="mt-5 max-w-sm text-muted-foreground" />
          {clinic.social.length > 0 && (
            <ul className="mt-3 flex gap-5">
              {clinic.social.map(({ label, url }) => (
                <li key={url}><a href={url} rel="noopener noreferrer" target="_blank" className={`text-link ${target}`}>{label}</a></li>
              ))}
            </ul>
          )}
        </div>
        <div className="grid grid-cols-2 gap-x-5 md:grid-cols-[1fr_2fr] md:gap-x-10">
          <FooterLinks title="Explore" links={explore} />
          <FooterLinks title="Treatment guides" links={guides} className="md:columns-2 md:gap-x-10" />
        </div>
      </Container>
      <Container>
        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-1 border-t py-5 text-sm text-muted-foreground">
          <p>© {clinic.name}. Information on this site is general and does not replace advice from a dentist.</p>
          <Link href="/privacy-policy" className={`${target} transition-colors hover:text-primary-foreground`}>Privacy policy</Link>
        </div>
      </Container>
    </footer>
  );
}
