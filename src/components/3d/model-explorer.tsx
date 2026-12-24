"use client";

import { Tabs } from "radix-ui";
import { useState } from "react";
import type { ModelId } from "@/types/clinic";
import { ModelParts } from "./model-parts";
import { ModelViewer } from "./model-viewer";
import { models } from "./models";

export function ModelExplorer() {
  const [id, setId] = useState<ModelId>("anatomy");
  return (
    <Tabs.Root value={id} onValueChange={(v) => setId(v as ModelId)}>
      <Tabs.List aria-label="3D models" className="grid grid-cols-2 gap-x-5 md:flex md:gap-9 md:border-b">
        {Object.entries(models).map(([key, { tab }]) => (
          <Tabs.Trigger
            key={key}
            value={key}
            className="h-12 cursor-pointer border-b text-left text-muted-foreground md:-mb-px md:border-b-2 md:border-transparent transition-colors -outline-offset-2 hover:text-(--link) data-[state=active]:border-(--link) data-[state=active]:text-(--link)"
          >
            {tab}
          </Tabs.Trigger>
        ))}
      </Tabs.List>
      <Tabs.Content value={id} className="mt-10 grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
        <ModelViewer key={id} id={id} className="mx-auto w-full max-w-xl lg:mx-0" />
        <div key={`${id}-text`} className="duration-250 ease-out-soft animate-in fade-in-0 slide-in-from-bottom-2">
          <h3 className="text-3xl md:text-4xl">{models[id].title}</h3>
          <p className="lead mt-4">{models[id].text}</p>
          <ModelParts id={id} />
        </div>
      </Tabs.Content>
    </Tabs.Root>
  );
}
