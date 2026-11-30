"use client";

import { useRef } from "react";
import Portal from "@/components/Portal";
import { usePointer } from "@/hooks/usePointer";

function Glyph({ tag, children }: { tag: string; children: string }) {
  return (
    <span className="char-split" aria-hidden>
      <span className="char-glyph-tag">
        {tag}
      </span>
      {children}
    </span>
  );
}

export default function Wordmark({ onOpen }: { onOpen: () => void }) {
  const ref = useRef<HTMLDivElement>(null);

  usePointer(({ x, y }) => {
    if (ref.current) {
      ref.current.style.transform = `perspective(1000px) rotateX(${y * -7}deg) rotateY(${x * 9}deg)`;
    }
  });

  return (
    <div className="relative flex items-center justify-center">
      {/* The visual wordmark mixes letters with decoration, so the heading is plain text. */}
      <h1 className="sr-only">Kocak</h1>
      <div ref={ref} className="hero-wordmark tracking-tighter" data-nosnippet="">
        <Glyph tag="01//K">K</Glyph>
        <Portal onOpen={onOpen} />
        <Glyph tag="03//C">C</Glyph>
        <Glyph tag="04//A">A</Glyph>
        <Glyph tag="05//K">K</Glyph>
      </div>
    </div>
  );
}
