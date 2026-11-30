"use client";

import { useEffect, useRef } from "react";

/** "Layer 02" dialog that opens from the portal. */
export default function DimensionOverlay({ open, onClose }: { open: boolean; onClose: () => void }) {
  const closeButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement;
    closeButton.current?.focus({ preventScroll: true });
    return () => {
      if (previous instanceof HTMLElement) previous.focus({ preventScroll: true });
    };
  }, [open]);

  return (
    <div
      className={`dimension-overlay fixed inset-0 z-50 flex items-center justify-center bg-[#08080a]/95 backdrop-blur-xl ${
        open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
      }`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="dimension-title"
      inert={!open}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="relative flex h-[78vh] w-[92vw] max-w-4xl flex-col justify-between overflow-hidden rounded-lg border border-[#00f0ff]/30 bg-[#0b0b10] p-6 shadow-[0_0_80px_rgba(0,240,255,0.15)] sm:p-10">
        <div className="laser-grid absolute inset-0 opacity-40" aria-hidden />

        <div className="relative z-10 flex items-center justify-between border-b border-white/10 pb-4">
          <div className="hud-mono flex items-center gap-2.5 text-white">
            <span className="h-2 w-2 animate-ping rounded-full bg-[#00f0ff]" />
            <span className="text-xs font-bold tracking-widest sm:text-sm">
              TRANS-STRATUM DESCENT // LAYER 02 OF ∞
            </span>
          </div>
          <button
            ref={closeButton}
            type="button"
            className="hud-mono rounded border border-white/20 bg-white/5 px-3.5 py-1.5 text-white/70 transition-all hover:border-[#00f0ff] hover:text-white"
            onClick={onClose}
          >
            [ ESC / COLLAPSE SINGULARITY ]
          </button>
        </div>

        <div className="relative z-10 my-6 flex flex-1 flex-col items-center justify-center overflow-hidden text-center">
          <div className="hud-mono mb-2 text-xs tracking-widest text-[#00f0ff]">
            HYPER-DIMENSIONAL APERTURE SYNCHRONIZED
          </div>
          <h2 id="dimension-title" className="mb-4 text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
            RECURSIVE ECHOES: 1994 → 2027 → ∞
          </h2>
          <p className="mb-6 max-w-xl font-mono text-xs leading-relaxed text-white/60 sm:text-sm sm:leading-5">
            Each typographic node of <span className="font-bold text-white">kocak.io</span> behaves as a
            localized gravitational singularity. Through spatial wave-particle modulation, the boundary
            between pure archival memory and post-synthetic computing dissolves.
          </p>

          <div className="relative my-2 flex h-56 w-56 items-center justify-center" aria-hidden>
            <div className="absolute inset-0 animate-ping rounded-full border border-[#00f0ff]/20 [animation-duration:2.5s]" />
            <div className="flex h-48 w-48 animate-spin items-center justify-center rounded-full border border-dashed border-cyan-400/40 [animation-duration:16s]">
              <div className="flex h-36 w-36 animate-spin items-center justify-center rounded-full border border-[#9d4edd]/50 [animation-direction:reverse] [animation-duration:10s]">
                <div className="flex h-24 w-24 items-center justify-center rounded-full border-2 border-white/60">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-linear-to-tr/srgb from-[#00f0ff] to-[#9d4edd] text-sm font-bold text-black shadow-[0_0_20px_#00f0ff]">
                    ∞
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="hud-mono mt-4 text-[9px] tracking-widest text-white/40">
            INTERFERENCE PATTERN: OPTICAL CHROMATIC HARMONIC #0294
          </div>
        </div>

        <div className="hud-mono relative z-10 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-4 text-[9px]">
          <span className="text-white/60">SUB-CARRIER: QUANTUM_ENTANGLED_IPV9</span>
          <span className="text-[#00f0ff]">LATENCY: 0.0004ms (SUPERCONDUCTING)</span>
          <span className="text-white/60">ANCHOR: 41.0082° N, 28.9784° E</span>
        </div>
      </div>
    </div>
  );
}
