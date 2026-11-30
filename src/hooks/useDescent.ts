import { useEffect } from "react";
import { currentLayer, goToLayer } from "@/hooks/useLayer";

/** Wheel travel in pixels that counts as a deliberate step. */
const THRESHOLD = 60;
/** A pause this long separates two gestures, so trackpad inertia stays one step. */
const GESTURE_GAP = 200;
const COOLDOWN = 700;

/** Whether the scrollable part of the layer still has room in this direction. */
function canScroll(target: EventTarget | null, direction: number) {
  const area =
    (target instanceof Element && target.closest("[data-layer-scroll]")) ||
    document.querySelector("[data-layer-scroll]");
  if (!area || currentLayer() === 1) return false;
  if (getComputedStyle(area).overflowY !== "auto") return false;
  return direction > 0
    ? area.scrollTop + area.clientHeight < area.scrollHeight - 1
    : area.scrollTop > 0;
}

/** Scroll wheel and keyboard travel between layers. */
export function useDescent({ paused, onTerminal }: { paused: boolean; onTerminal: () => void }) {
  useEffect(() => {
    if (paused) return;
    let travelled = 0;
    let lastEvent = -Infinity;
    let lastStep = -Infinity;
    let spent = false;

    const onWheel = (event: WheelEvent) => {
      // ctrlKey marks a pinch zoom.
      if (event.ctrlKey) return;
      const now = performance.now();
      if (now - lastEvent > GESTURE_GAP) {
        travelled = 0;
        spent = false;
      }
      lastEvent = now;
      if (spent) return;
      if (canScroll(event.target, event.deltaY)) {
        // Scrolling the content must not carry over into the next layer.
        spent = true;
        return;
      }
      travelled += event.deltaY * (event.deltaMode === 1 ? 40 : 1);
      if (Math.abs(travelled) < THRESHOLD || now - lastStep < COOLDOWN) return;
      spent = true;
      lastStep = now;
      goToLayer(currentLayer() + Math.sign(travelled));
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      const { target } = event;
      if (target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement) return;

      if (event.key === "`" || event.key === "~" || event.code === "Backquote") {
        event.preventDefault();
        onTerminal();
      } else if (event.key === "Escape") {
        goToLayer(1);
      } else if (event.code === "Space") {
        // Focused buttons and links keep their native behaviour.
        if (target instanceof HTMLButtonElement || target instanceof HTMLAnchorElement) return;
        event.preventDefault();
        if (!event.repeat) goToLayer(currentLayer() + 1);
      } else if (event.key === "ArrowDown" || event.key === "ArrowUp") {
        const direction = event.key === "ArrowDown" ? 1 : -1;
        if (canScroll(target, direction)) return;
        event.preventDefault();
        if (!event.repeat) goToLayer(currentLayer() + direction);
      }
    };

    window.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [paused, onTerminal]);
}
