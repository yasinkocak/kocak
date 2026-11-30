"use client";

import { useRef } from "react";
import LensCanvas from "@/components/LensCanvas";
import { useLayer } from "@/hooks/useLayer";
import { usePointer } from "@/hooks/usePointer";
import { getLayer } from "@/lib/layer";

/** Cursor beacon, gravity lens and holographic glow behind the stage. */
export default function Backdrop() {
  const beacon = useRef<HTMLDivElement>(null);
  const layer = useLayer();

  usePointer(({ clientX, clientY, x, y }) => {
    document.documentElement.style.setProperty("--mouse-x", String(x));
    document.documentElement.style.setProperty("--mouse-y", String(y));
    if (beacon.current) {
      beacon.current.style.left = `${clientX}px`;
      beacon.current.style.top = `${clientY}px`;
    }
  });

  return (
    <div aria-hidden>
      <div ref={beacon} className="cursor-beacon" />
      <div className="laser-grid backdrop-grid" />
      <LensCanvas accent={layer === 1 ? "#00f0ff" : getLayer(layer).accent} />
      <div className="holo-glow" />
    </div>
  );
}
