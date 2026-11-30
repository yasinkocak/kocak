"use client";

import { useEffect, useRef } from "react";
import { useLayer } from "@/hooks/useLayer";
import { usePointer } from "@/hooks/usePointer";
import { layerLabel } from "@/lib/layer";

function utcTimecode(now: Date) {
  const pad = (value: number) => String(value).padStart(2, "0");
  const centiseconds = Math.floor(now.getUTCMilliseconds() / 10);
  return `${pad(now.getUTCHours())}:${pad(now.getUTCMinutes())}:${pad(now.getUTCSeconds())}:${pad(centiseconds)} UTC`;
}

export default function HudFooter() {
  const layer = useLayer();
  const coords = useRef<HTMLSpanElement>(null);
  const timecode = useRef<HTMLSpanElement>(null);

  usePointer(({ x, y }) => {
    if (coords.current) {
      const lat = (41.0082 + y * 0.015).toFixed(4);
      const lng = (28.9784 + x * 0.015).toFixed(4);
      coords.current.textContent = `${lat}° N, ${lng}° E`;
    }
  });

  useEffect(() => {
    const update = () => {
      if (timecode.current) timecode.current.textContent = utcTimecode(new Date());
    };
    update();
    const timer = setInterval(update, 35);
    return () => clearInterval(timer);
  }, []);

  return (
    <footer className="relative z-40 flex w-full flex-wrap items-end justify-between gap-3 short:flex-nowrap">
      <div className="flex items-center gap-3">
        <div data-nosnippet="" className="telemetry-tag hud-mono border-[#9d4edd]/30 font-medium whitespace-nowrap text-white">
          layer {layerLabel(layer)} / ∞
        </div>
        <div data-nosnippet="" className="telemetry-tag hud-mono hidden items-center gap-1.5 border-[#9d4edd]/30 text-white/50 sm:flex short:hidden">
          <span className="h-1 w-1 rounded-full bg-[#c77dff]" />
          <span>
            TEMPORAL ANCHOR: <span className="text-[#ffb703]/90">2027.04.18</span>
          </span>
        </div>
        <a
          href="https://www.lastmod.ai"
          target="_blank"
          rel="noopener"
          className="telemetry-tag hud-mono cursor-pointer border-[#9d4edd]/30 whitespace-nowrap text-white/70 transition-colors hover:text-[#ffb703]"
        >
          ai visibility
        </a>
      </div>

      <div data-nosnippet="" className="telemetry-tag hud-mono flex items-center gap-3 border-[#9d4edd]/30 text-right whitespace-nowrap max-sm:gap-2 max-sm:text-[9px] max-sm:tracking-[0.08em]">
        <span className="hidden text-white/40 md:inline short:hidden">EXP. REF: 2027.ART.009</span>
        <span className="hidden text-[#9d4edd]/40 md:inline short:hidden">•</span>
        <span ref={coords} className="text-white/70">
          41.0082° N, 28.9784° E
        </span>
        <span className="text-[#9d4edd]/40">•</span>
        <span ref={timecode} className="font-semibold text-[#ffb703]">
          00:00:00:00 UTC
        </span>
      </div>
    </footer>
  );
}
