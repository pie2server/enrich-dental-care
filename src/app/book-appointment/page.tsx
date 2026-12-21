import { AppointmentForm } from "@/components/booking/appointment-form";
import { clinic } from "@/config/clinic";
import { getEmailProvider } from "@/lib/email/provider";
import { pageMetadata } from "@/lib/metadata";
import { getTreatment } from "@/config/treatments";
import { clinicDate, lastBookableDate } from "@/schemas/appointment";

// Email settings and today's date are read on each request, not at build time.
export const dynamic = "force-dynamic";

export const metadata = pageMetadata({
  title: "Request an appointment",
  description: "Request an appointment at Enrich Dental Care in Nizampet, Hyderabad. The clinic will contact you to confirm availability.",
  path: "/book-appointment",
});

export default async function BookAppointmentPage({ searchParams }: PageProps<"/book-appointment">) {
  const { treatment } = await searchParams;
  const canSend = getEmailProvider() !== null;
  return (
      <div className="wrap grid gap-14 pt-36 pb-24 md:pt-44 md:pb-36 lg:grid-cols-[1.6fr_1fr] lg:gap-24">
        <div>
          <h1 className="rise max-w-[12ch]">Request an appointment</h1>
          <p className="lead mt-6 mb-12 max-w-xl">Tell us when suits you. The clinic will contact you to confirm availability, so this is a request and not a booking.</p>
        {canSend ? (
          <AppointmentForm minDate={clinicDate()} maxDate={lastBookableDate()} treatment={typeof treatment === "string" ? getTreatment(treatment)?.slug : undefined} />
        ) : (
          <div className="self-start border-t pt-8">
            <h2 className="text-3xl md:text-4xl">Please call us for now</h2>
            <p className="lead mt-4">Online requests are not available yet. You can arrange a visit by phone.</p>
            <a href={clinic.phone.href} className="text-link mt-6 inline-block font-heading text-4xl text-primary">{clinic.phone.display}</a>
          </div>
        )}
        </div>
        <aside className="space-y-8 self-start bg-secondary p-7 md:p-9 lg:sticky lg:top-32">
          <div>
            <h2 className="text-2xl">Prefer to talk?</h2>
            <p className="mt-2">
              Call <a href={clinic.phone.href} className="text-link whitespace-nowrap text-primary">{clinic.phone.display}</a>
            </p>
          </div>
          <div>
            <h2 className="text-2xl">In severe pain?</h2>
            <p className="mt-2">Please call instead of using the form. If swelling affects your breathing or swallowing, go to the nearest hospital emergency department.</p>
          </div>
          <div>
            <h2 className="text-2xl">Where we are</h2>
            <address className="mt-2 not-italic">{clinic.address.lines.map((l) => <span key={l} className="block">{l}</span>)}</address>
            <a href={clinic.mapsUrl} target="_blank" rel="noopener noreferrer" className="text-link mt-3 inline-block text-primary">Get directions<span className="sr-only"> (opens Google Maps)</span></a>
          </div>
        </aside>
      </div>
  );
}
