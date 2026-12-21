import { clinic } from "@/config/clinic";

/** Renders nothing until the clinic confirms its hours. */
export function OpeningHoursList({ className }: { className?: string }) {
  if (!clinic.openingHours) return null;
  return (
    <dl className={className}>
      {clinic.openingHours.map(({ days, opens, closes }) => (
        <div key={days.join()} className="flex justify-between gap-6">
          <dt>{days.length > 1 ? `${days[0]} to ${days.at(-1)}` : days[0]}</dt>
          <dd className="tabular-nums">{opens} to {closes}</dd>
        </div>
      ))}
    </dl>
  );
}
