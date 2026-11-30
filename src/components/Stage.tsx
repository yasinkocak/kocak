"use client";

import { useCallback, useEffect, useState } from "react";
import DimensionOverlay from "@/components/DimensionOverlay";
import Wordmark from "@/components/Wordmark";

/** Centre of the page: wordmark, portal hint and the layer 02 overlay. */
export default function Stage() {
  const [open, setOpen] = useState(false);
  const openDimension = useCallback(() => setOpen(true), []);
  const closeDimension = useCallback(() => setOpen(false), []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeDimension();
      // Focused buttons keep their native spacebar behaviour.
      if (event.code === "Space" && !(event.target instanceof HTMLButtonElement)) {
        event.preventDefault();
        openDimension();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [openDimension, closeDimension]);

  return (
    <>
      <main className="relative z-30 flex w-full flex-1 flex-col items-center justify-center">
        <div data-nosnippet="" className="mb-4 flex items-center gap-4 text-center opacity-70 max-sm:mb-10 short:mb-7">
          <div className="hud-mono flex items-center gap-1.5 text-[9px]">
            <span className="inline-block h-1.5 w-1.5 rounded-xs bg-[#ffb703]" />
            <span className="text-white/80">
              DIMENSIONAL APERTURE: <span className="font-semibold text-[#ffb703]">LOCK ACTIVE</span>
            </span>
          </div>
          <div className="hidden text-xs text-[#9d4edd]/60 sm:block">•</div>
          <div className="hud-mono hidden items-center gap-1.5 text-[9px] sm:flex">
            <span className="text-white/50">
              CORE RESONANCE: <span className="font-medium text-[#c77dff]">1.618 GEV</span>
            </span>
          </div>
        </div>

        <Wordmark onOpen={openDimension} />

        <button
          type="button"
          className="mt-8 max-sm:mt-8 short:mt-5 pointer-coarse:p-2 flex cursor-pointer flex-col items-center gap-1.5 opacity-60 transition-opacity duration-500 hover:opacity-100"
          onClick={openDimension}
        >
          <span data-nosnippet="" className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 animate-ping rounded-full bg-[#ffb703]" />
            <span className="hud-mono text-[10px] tracking-[0.25em] text-white transition-colors hover:text-[#ffb703]">
              [ INITIATE QUANTUM DILATION ]
            </span>
          </span>
          <span data-nosnippet="" className="hud-mono text-[8px] tracking-wider text-white/40">
            <span className="pointer-coarse:hidden">CLICK PORTAL OR PRESS SPACEBAR</span>
            <span className="hidden pointer-coarse:inline">TAP THE PORTAL</span>
          </span>
        </button>
      </main>

      <DimensionOverlay open={open} onClose={closeDimension} />
    </>
  );
}
