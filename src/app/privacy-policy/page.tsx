import { Container } from "@/components/layout/container";
import { clinic } from "@/config/clinic";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Privacy policy",
  description: "What Enrich Dental Care's website collects when you request an appointment, why it asks, and what happens to it.",
  path: "/privacy-policy",
});

const collected = [
  { what: "Full name", why: "So the clinic knows who to ask for." },
  { what: "Phone number", why: "So the clinic can call you to agree a time." },
  { what: "Treatment of interest", why: "So the clinic knows what the visit is about. You can choose “I am not sure yet”." },
  { what: "Preferred date and time", why: "So the clinic can check availability before calling." },
  { what: "Email (optional)", why: "Another way to reach you." },
  { what: "Message (optional)", why: "Anything else that helps arrange the visit. Please leave out medical history." },
];

const sections = [
  { id: "collect", title: "What we ask for, and why" },
  { id: "use", title: "What happens to it" },
  { id: "technical", title: "Technical information" },
  { id: "choices", title: "Your choices" },
];

export default function PrivacyPage() {
  const [collect, use, technical, choices] = sections;
  return (
    <Container className="grid gap-12 pt-36 pb-24 md:pt-44 md:pb-36 lg:grid-cols-[1fr_2fr] lg:gap-20">
      <div className="self-start lg:sticky lg:top-32">
        <h1 className="rise text-5xl md:text-6xl">Privacy policy</h1>
        <nav aria-label="On this page" className="mt-8">
          <ul>
            {sections.map(({ id, title }) => (
              <li key={id}>
                <a href={`#${id}`} className="inline-flex min-h-11 items-center text-lg text-primary underline-offset-[0.35em] hover:underline">{title}</a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="max-w-2xl space-y-16 text-lg leading-relaxed [&_h2]:mb-6 [&_p+p]:mt-4">
        <p className="lead">This explains what this website does with the details you send when you request an appointment. It does not cover records kept by the clinic when you visit.</p>
        <section id={collect.id}>
          <h2>{collect.title}</h2>
          <dl className="border-t">
            {collected.map(({ what, why }) => (
              <div key={what} className="grid gap-x-6 border-b py-4 sm:grid-cols-[14rem_1fr]">
                <dt className="font-medium">{what}</dt>
                <dd className="text-muted-foreground">{why}</dd>
              </div>
            ))}
          </dl>
        </section>
        <section id={use.id}>
          <h2>{use.title}</h2>
          <p>The website sends your request to the clinic by email so that someone can contact you. The website does not store it in a database, and it is not used for advertising.</p>
          <p>The email stays in the clinic’s mailbox, which is run by its email provider. To find out how long the clinic keeps requests, please ask the clinic.</p>
        </section>
        <section id={technical.id}>
          <h2>{technical.title}</h2>
          <p>To limit spam, the website briefly holds the internet address that a form request came from in memory. To avoid sending the same request twice, it also keeps a one-way code made from your request for up to an hour. The code does not contain your details. Hosting services may also keep standard access logs.</p>
          <p>This website sets no advertising or analytics cookies. The Google map appears only if you choose to show it. That map, and links to Google Maps, are Google’s own service, which may set cookies and has its own privacy policy.</p>
        </section>
        <section id={choices.id}>
          <h2>{choices.title}</h2>
          <p>
            You do not have to use the form: you can arrange a visit by phone. To ask what the clinic holds about you, or to ask for a request to be corrected or deleted, call{" "}
            <a href={clinic.phone.href} className="text-link whitespace-nowrap text-primary">{clinic.phone.display}</a>.
          </p>
        </section>
      </div>
    </Container>
  );
}
