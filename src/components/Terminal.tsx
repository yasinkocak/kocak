"use client";

import { useEffect, useRef, useState } from "react";
import { runCommand } from "@/lib/commands";
import { layerLabel } from "@/lib/layer";

const GREETING = ["kocak.io archive shell — type 'help'"];

/** Hidden shell, opened with ~ or by tapping the archive node tag. */
export default function Terminal({
  open,
  layer,
  onClose,
  onTravel,
}: {
  open: boolean;
  layer: number;
  onClose: () => void;
  onTravel: (depth: number) => void;
}) {
  const [lines, setLines] = useState(GREETING);
  const [value, setValue] = useState("");
  const history = useRef<string[]>([]);
  const cursor = useRef(0);
  const input = useRef<HTMLInputElement>(null);
  const output = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement;
    input.current?.focus({ preventScroll: true });
    return () => {
      if (previous instanceof HTMLElement) previous.focus({ preventScroll: true });
    };
  }, [open]);

  useEffect(() => {
    if (output.current) output.current.scrollTop = output.current.scrollHeight;
  }, [lines, open]);

  if (!open) return null;

  const submit = () => {
    const result = runCommand(value, layer);
    if (value.trim()) history.current.push(value);
    cursor.current = history.current.length;
    setValue("");
    if (result.action === "clear") setLines([]);
    else setLines((previous) => [...previous, `> ${value}`, ...result.lines].slice(-200));
    if (result.action === "exit") onClose();
    if (result.layer !== undefined) onTravel(result.layer);
  };

  const recall = (step: number) => {
    cursor.current = Math.min(Math.max(cursor.current + step, 0), history.current.length);
    setValue(history.current[cursor.current] ?? "");
  };

  return (
    <div
      className="terminal fixed inset-x-2 bottom-2 z-[60] mx-auto flex h-[45dvh] max-w-2xl flex-col rounded-lg border border-[#00f0ff]/30 bg-[#050508]/95 p-3 font-mono text-xs text-white/70 shadow-[0_0_60px_rgba(0,240,255,0.15)] short:h-[70dvh]"
      role="dialog"
      aria-label="Terminal"
      data-nosnippet=""
      onClick={() => input.current?.focus({ preventScroll: true })}
      onKeyDown={(event) => {
        if (event.key !== "Escape" && event.key !== "`" && event.key !== "~" && event.code !== "Backquote") return;
        event.preventDefault();
        // Keeps Escape from also surfacing to layer 01.
        event.stopPropagation();
        onClose();
      }}
    >
      <div className="flex items-center justify-between border-b border-white/10 pb-2">
        <span className="hud-mono text-[#00f0ff]">SHELL // LAYER {layerLabel(layer)}</span>
        <button type="button" className="hud-mono pointer-coarse:p-2 hover:text-white" onClick={onClose}>
          [ EXIT ]
        </button>
      </div>
      <div ref={output} className="min-h-0 flex-1 overflow-y-auto py-2 whitespace-pre-wrap" role="log">
        {lines.map((line, i) => (
          <div key={i}>{line}</div>
        ))}
      </div>
      <form
        className="flex items-center gap-2 border-t border-white/10 pt-2"
        onSubmit={(event) => {
          event.preventDefault();
          submit();
        }}
      >
        <span className="text-[#ffb703]" aria-hidden>
          &gt;
        </span>
        <input
          ref={input}
          // 16px stops iOS from zooming in on focus.
          className="w-full bg-transparent text-white outline-none pointer-coarse:text-base"
          aria-label="Command"
          autoCapitalize="off"
          autoComplete="off"
          autoCorrect="off"
          spellCheck={false}
          value={value}
          onChange={(event) => setValue(event.target.value)}
          onKeyDown={(event) => {
            if (event.key !== "ArrowUp" && event.key !== "ArrowDown") return;
            event.preventDefault();
            recall(event.key === "ArrowUp" ? -1 : 1);
          }}
        />
      </form>
    </div>
  );
}
