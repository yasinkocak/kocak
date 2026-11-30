"use client";

import { useRef } from "react";
import Portal from "@/components/Portal";
import { usePointer } from "@/hooks/usePointer";

function Glyph({ tag, children }: { tag: string; children: string }) {
  return (
    <span className="char-split">
      <span className="char-glyph-tag" aria-hidden>
        {tag}
      </span>
      {children}
    </span>
  );
}

export default function Wordmark({ onOpen }: { onOpen: () => void }) {
  const ref = useRef<HTMLHeadingElement>(null);

  usePointer(({ x, y }) => {
    if (ref.current) {
      ref.current.style.transform = `perspective(1000px) rotateX(${y * -7}deg) rotateY(${x * 9}deg)`;
    }
  });

  return (
    <div className="relative flex items-center justify-center">
      <h1 ref={ref} className="hero-wordmark tracking-tighter">
        <Glyph tag="01//K">K</Glyph>
        <Portal onOpen={onOpen} />
        <Glyph tag="03//C">C</Glyph>
        <Glyph tag="04//A">A</Glyph>
        <Glyph tag="05//K">K</Glyph>
      </h1>
    </div>
  );
}
