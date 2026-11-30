"use client";

import { useRef } from "react";
import { usePointer } from "@/hooks/usePointer";

/** Cursor beacon, laser grid and holographic glow behind the stage. */
export default function Backdrop() {
  const beacon = useRef<HTMLDivElement>(null);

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
      <div className="laser-grid" />
      <div className="holo-glow" />
    </div>
  );
}
