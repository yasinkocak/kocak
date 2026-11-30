"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import DimensionOverlay from "@/components/DimensionOverlay";
import Terminal from "@/components/Terminal";
import Wordmark from "@/components/Wordmark";
import { useDescent } from "@/hooks/useDescent";
import { goToLayer, useLayer } from "@/hooks/useLayer";
import { OPEN_TERMINAL } from "@/lib/site";

let greeted = false;

/** Centre of the page: wordmark, portal hint, the deeper layers and the terminal. */
export default function Stage() {
  const layer = useLayer();
  const open = layer > 1;
  const [terminal, setTerminal] = useState(false);
  const main = useRef<HTMLElement>(null);

  // The overlay keeps showing the last deep layer while it fades out.
  const [shown, setShown] = useState({ layer: 2, direction: 1 });
  if (open && layer !== shown.layer) {
    setShown({ layer, direction: layer > shown.layer ? 1 : -1 });
  }

  const openDimension = useCallback(() => goToLayer(2), []);
  const closeDimension = useCallback(() => goToLayer(1), []);
  const openTerminal = useCallback(() => setTerminal(true), []);
  const closeTerminal = useCallback(() => setTerminal(false), []);
  useDescent({ paused: terminal, onTerminal: openTerminal });

  useEffect(() => {
    window.addEventListener(OPEN_TERMINAL, openTerminal);
    return () => window.removeEventListener(OPEN_TERMINAL, openTerminal);
  }, [openTerminal]);

  useEffect(() => {
    if (greeted) return;
    greeted = true;
    console.log("%c  ( O )  kocak.io\n  you look like someone who reads consoles. press ~ on the page.", "color:#00f0ff;font-family:monospace");
  }, []);

  // Dive towards the O.
  useLayoutEffect(() => {
    const element = main.current;
    const portal = element?.querySelector(".portal-letter-container");
    if (!open || !element || !portal) return;
    const outer = element.getBoundingClientRect();
    const inner = portal.getBoundingClientRect();
    element.style.transformOrigin = `${inner.x + inner.width / 2 - outer.x}px ${inner.y + inner.height / 2 - outer.y}px`;
  }, [open]);

  return (
    <>
      <main ref={main} className={`stage relative z-30 flex w-full flex-1 flex-col items-center justify-center ${open ? "stage-dived" : ""}`}>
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

      <DimensionOverlay
        open={open}
        depth={shown.layer}
        direction={shown.direction}
        suspended={terminal}
        onClose={closeDimension}
      />
      <Terminal open={terminal} layer={layer} onClose={closeTerminal} onTravel={goToLayer} />
    </>
  );
}
