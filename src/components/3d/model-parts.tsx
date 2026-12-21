import type { ModelId } from "@/types/clinic";
import { models } from "./models";

export function ModelParts({ id }: { id: ModelId }) {
  return (
    <dl className="mt-8 border-t">
      {models[id].parts.map(({ name, text }) => (
        <div key={name} className="grid gap-x-6 border-b py-4 sm:grid-cols-[10rem_1fr]">
          <dt className="font-medium text-(--link)">{name}</dt>
          <dd className="text-muted-foreground">{text}</dd>
        </div>
      ))}
    </dl>
  );
}
