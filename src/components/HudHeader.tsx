"use client";

import { useEffect, useRef, useState } from "react";
import { usePointer } from "@/hooks/usePointer";
import { OPEN_TERMINAL } from "@/lib/site";

const BARS = [
  { height: 6, color: "#c77dff" },
  { height: 11, color: "#ffb703" },
  { height: 4, color: "#c77dff" },
  { height: 13, color: "#ffb703" },
  { height: 8, color: "#c77dff" },
];
const MODULATED_COLOR = "#38ef7d";

export default function HudHeader() {
  const [modulated, setModulated] = useState(false);
  const flux = useRef<HTMLSpanElement>(null);
  const neuralSync = useRef<HTMLSpanElement>(null);
  const bars = useRef<HTMLSpanElement>(null);

  usePointer(() => {
    if (flux.current && Math.random() < 0.15) {
      flux.current.textContent = `${(4.75 + Math.random() * 0.2).toFixed(2)} THz`;
    }
    for (const bar of bars.current?.children ?? []) {
      (bar as HTMLElement).style.height = `${Math.floor(3 + Math.random() * 12)}px`;
    }
  });

  useEffect(() => {
    const timer = setInterval(() => {
      if (neuralSync.current) {
        neuralSync.current.textContent = `${(99.94 + Math.random() * 0.05).toFixed(2)}%`;
      }
    }, 1400);
    return () => clearInterval(timer);
  }, []);

  return (
    <header className="relative z-40 flex w-full flex-wrap items-start justify-between gap-4 max-sm:gap-2">
      <div data-nosnippet="" className="flex items-center gap-3">
        <button
          type="button"
          className="telemetry-tag relative flex items-center gap-2 border-[#9d4edd]/30 max-sm:px-2 pointer-coarse:after:absolute pointer-coarse:after:-inset-3"
          onClick={() => window.dispatchEvent(new Event(OPEN_TERMINAL))}
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#ffb703] opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#ffb703]" />
          </span>
          <span className="hud-mono font-bold tracking-widest whitespace-nowrap text-white max-sm:text-[9px] max-sm:tracking-[0.06em]">
            kocak.io // archive node<span className="max-[23rem]:hidden"> [0x9F4]</span>
          </span>
        </button>
        <div className="telemetry-tag hud-mono hidden items-center gap-2 border-[#9d4edd]/30 lg:flex">
          <span className="text-white/40">STATUS:</span>
          <span className="font-semibold tracking-wider text-[#ffb703]">SYNCHRONIZED</span>
        </div>
      </div>

      <div data-nosnippet="" className="flex items-center gap-3">
        <div className="telemetry-tag hud-mono hidden items-center gap-3 border-[#9d4edd]/30 sm:flex">
          <div>
            <span className="text-white/40">NEURAL_SYNC:</span>{" "}
            <span ref={neuralSync} className="text-[#c77dff]">
              99.98%
            </span>
          </div>
          <span className="text-white/20">|</span>
          <div>
            <span className="text-white/40">FLUX:</span>{" "}
            <span ref={flux} className="font-medium text-[#ffb703]">
              4.82 THz
            </span>
          </div>
        </div>

        <button
          type="button"
          className="telemetry-tag relative flex cursor-pointer items-center gap-1.5 border-[#9d4edd]/30 pointer-coarse:after:absolute pointer-coarse:after:-inset-3"
          title="Modulate Frequency Array"
          aria-pressed={modulated}
          onClick={() => setModulated((value) => !value)}
        >
          <span className="hud-mono mr-1 hidden text-white/50 sm:inline">ARRAY</span>
          <span ref={bars} className="flex h-3.5 items-end gap-1 px-0.5" aria-hidden>
            {BARS.map((bar, i) => (
              <span
                key={i}
                className="quantum-freq-bar"
                style={{ height: bar.height, background: modulated ? MODULATED_COLOR : bar.color }}
              />
            ))}
          </span>
          <span
            className="hud-mono ml-1 text-[9px] font-semibold text-[#ffb703]"
            style={modulated ? { color: MODULATED_COLOR } : undefined}
          >
            {modulated ? "96kHz [HI-RES]" : "48kHz"}
          </span>
        </button>
      </div>
    </header>
  );
}
