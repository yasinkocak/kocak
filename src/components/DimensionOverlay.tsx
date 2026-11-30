"use client";

import { useEffect, useRef } from "react";
import { goToLayer } from "@/hooks/useLayer";
import { MAX_LAYER, getLayer, layerLabel } from "@/lib/layer";

const STEP =
  "hud-mono rounded border border-white/20 bg-white/5 px-3.5 py-1.5 text-white/70 transition-all hover:border-[#00f0ff] hover:text-white pointer-coarse:py-3";

/** Dialog for every layer below the surface. */
export default function DimensionOverlay({
  open,
  depth,
  direction,
  suspended,
  onClose,
}: {
  open: boolean;
  depth: number;
  /** 1 after descending, -1 after ascending. */
  direction: number;
  /** The terminal is open and owns the focus. */
  suspended: boolean;
  onClose: () => void;
}) {
  const descendButton = useRef<HTMLButtonElement>(null);
  const layer = getLayer(depth);

  useEffect(() => {
    if (!open || suspended) return;
    const previous = document.activeElement;
    // Space and Enter then keep going down.
    descendButton.current?.focus({ preventScroll: true });
    return () => {
      if (previous instanceof HTMLElement) previous.focus({ preventScroll: true });
    };
  }, [open, suspended]);

  return (
    <div
      className={`dimension-overlay fixed inset-0 z-50 flex items-center justify-center bg-[#08080a]/95 backdrop-blur-xl ${
        open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
      }`}
      role="dialog"
      data-nosnippet=""
      aria-modal="true"
      aria-labelledby="dimension-title"
      inert={!open}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="relative flex h-[78vh] w-[92vw] max-w-4xl flex-col justify-between overflow-hidden rounded-lg border border-[#00f0ff]/30 bg-[#0b0b10] p-6 shadow-[0_0_80px_rgba(0,240,255,0.15)] sm:p-10 max-sm:h-auto max-sm:max-h-[calc(100dvh-2rem)] max-sm:p-5 short:h-[calc(100dvh-1rem)] short:p-4">
        <div className="laser-grid absolute inset-0 opacity-40" aria-hidden />

        <div className="relative z-10 flex items-center justify-between gap-3 border-b border-white/10 pb-4 short:pb-2">
          <div className="hud-mono flex items-center gap-2.5 text-white">
            <span className="h-2 w-2 animate-ping rounded-full bg-[#00f0ff]" />
            <span className="text-xs font-bold tracking-widest sm:text-sm max-sm:text-[10px]">
              TRANS-STRATUM DESCENT // LAYER {layer.label} OF ∞
            </span>
          </div>
          <button
            type="button"
            className="hud-mono shrink-0 pointer-coarse:py-3 rounded border border-white/20 bg-white/5 px-3.5 py-1.5 text-white/70 transition-all hover:border-[#00f0ff] hover:text-white"
            onClick={onClose}
          >
            <span className="pointer-coarse:hidden">[ ESC / COLLAPSE SINGULARITY ]</span>
            <span className="hidden pointer-coarse:inline">[ CLOSE ]</span>
          </button>
        </div>

        <div
          key={depth}
          data-layer-scroll=""
          aria-live="polite"
          className={`${direction > 0 ? "layer-dive" : "layer-rise"} relative z-10 my-6 flex min-h-0 flex-1 flex-col items-center overflow-hidden text-center max-sm:overflow-y-auto short:overflow-y-auto [justify-content:safe_center] *:shrink-0 max-sm:my-4 short:my-2`}
        >
          <div className="hud-mono mb-2 text-xs tracking-widest" style={{ color: layer.accent }}>
            {layer.status}
          </div>
          <h2 id="dimension-title" className="mb-4 text-2xl font-extrabold tracking-tight text-white sm:text-4xl max-sm:text-lg max-sm:text-balance short:mb-2 short:text-xl">
            {layer.title}
          </h2>
          <p className="mb-6 max-w-xl font-mono text-xs leading-relaxed text-white/60 sm:text-sm sm:leading-5">
            {depth === 2 ? (
              <>
                Each typographic node of <span className="font-bold text-white">kocak.io</span> behaves as a
                localized gravitational singularity. Through spatial wave-particle modulation, the boundary
                between pure archival memory and post-synthetic computing dissolves.
              </>
            ) : (
              layer.log
            )}
          </p>

          <div className="relative my-2 flex h-56 w-56 items-center justify-center max-sm:my-0 max-sm:[zoom:0.65] [@media(max-height:600px)]:hidden" aria-hidden>
            <div
              className="absolute inset-0 animate-ping rounded-full border opacity-20 [animation-duration:2.5s] max-sm:animate-none"
              style={{ borderColor: layer.accent }}
            />
            {layer.rings.map((ring, i) => (
              <div
                key={i}
                className="absolute animate-spin rounded-full border opacity-60"
                style={{
                  width: ring.size,
                  height: ring.size,
                  borderStyle: ring.style,
                  borderColor: ring.color,
                  animationDuration: `${ring.duration}s`,
                  animationDirection: ring.reverse ? "reverse" : "normal",
                }}
              />
            ))}
            <div
              className="flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold text-black"
              style={{
                background: `linear-gradient(to top right, ${layer.accent}, ${layer.secondary})`,
                boxShadow: `0 0 20px ${layer.accent}`,
              }}
            >
              ∞
            </div>
          </div>

          <div className="hud-mono mt-4 text-[9px] tracking-widest text-white/40 max-sm:mt-2">
            INTERFERENCE PATTERN: OPTICAL CHROMATIC HARMONIC {layer.harmonic}
          </div>
        </div>

        <div className="relative z-10 mb-4 flex justify-center gap-3 short:mb-0">
          <button type="button" className={STEP} onClick={() => goToLayer(depth - 1)}>
            ↑ {depth > 2 ? `LAYER ${layerLabel(depth - 1)}` : "SURFACE"}
          </button>
          <button ref={descendButton} type="button" className={STEP} disabled={depth >= MAX_LAYER} onClick={() => goToLayer(depth + 1)}>
            ↓ DESCEND
          </button>
        </div>

        <div className="hud-mono relative z-10 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-4 text-[9px] short:hidden">
          <span className="text-white/60">SUB-CARRIER: {layer.carrier}</span>
          <span style={{ color: layer.accent }}>LATENCY: {layer.latency} (SUPERCONDUCTING)</span>
          <span className="text-white/60">ANCHOR: 41.0082° N, 28.9784° E</span>
        </div>
      </div>
    </div>
  );
}
