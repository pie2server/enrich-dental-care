"use client";

import { RotateCcw, RotateCw } from "lucide-react";
import dynamic from "next/dynamic";
import { useReducedMotion } from "motion/react";
import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import type { ModelId } from "@/types/clinic";
import { cn } from "@/lib/utils";
import { models } from "./models";
import { SceneFrame } from "./scene-frame";

const ModelScene = dynamic(() => import("./model-scene"), { ssr: false });

/** Mount with key={id} so each model starts from its own still and slider position. */
export function ModelViewer({ id, className }: { id: ModelId; className?: string }) {
  const model = models[id];
  const reduced = useReducedMotion() ?? false;
  const [amount, setAmount] = useState(model.initial);
  const [rotation, setRotation] = useState(0);
  const [live, setLive] = useState(false);
  const drag = useRef<{ x: number; from: number } | null>(null);

  const clamp = (r: number) => Math.max(-model.turn, Math.min(model.turn, r));
  const turnBy = (step: number) => setRotation((r) => clamp(r + step));

  return (
    <div className={className}>
      <div
        className={cn("touch-pan-y", live && "cursor-grab active:cursor-grabbing")}
        onPointerDown={(e) => {
          if (!live) return;
          e.currentTarget.setPointerCapture(e.pointerId);
          drag.current = { x: e.clientX, from: rotation };
        }}
        onPointerMove={(e) => drag.current && setRotation(clamp(drag.current.from + (e.clientX - drag.current.x) * 0.008))}
        onPointerUp={() => (drag.current = null)}
        onPointerCancel={() => (drag.current = null)}
      >
        <SceneFrame still={{ src: model.poster, alt: model.alt, sizes: "(min-width: 1024px) 50vw, 100vw" }} className="aspect-square overflow-hidden select-none" onLive={setLive}>
          {(scene) => <ModelScene id={id} amount={amount} rotation={rotation} reduced={reduced} {...scene} />}
        </SceneFrame>
      </div>

      {/* Space stays reserved so nothing jumps when the controls appear. */}
      <div className={cn("flex items-end gap-3", !live && "invisible")}>
        <label className="min-w-0 flex-1">
          <span className="font-medium">{model.slider.label}</span>
          <input
            type="range"
            min={0}
            max={1}
            step={0.01}
            value={amount}
            onChange={(e) => setAmount(Number(e.target.value))}
            aria-valuetext={`${Math.round(amount * 100)}% ${model.slider.to.toLowerCase()}`}
            className="slider"
          />
          <span aria-hidden className="flex justify-between text-sm text-muted-foreground">
            <span>{model.slider.from}</span>
            <span>{model.slider.to}</span>
          </span>
        </label>
        <Button variant="ghost" size="icon" className="border-current/40" aria-label="Turn left" onClick={() => turnBy(-0.5)}>
          <RotateCcw />
        </Button>
        <Button variant="ghost" size="icon" className="border-current/40" aria-label="Turn right" onClick={() => turnBy(0.5)}>
          <RotateCw />
        </Button>
      </div>
    </div>
  );
}
