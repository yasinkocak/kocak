import { useSyncExternalStore } from "react";
import { clampLayer, parseLayer } from "@/lib/layer";

// pushState fires no event of its own.
const CHANGE = "layerchange";
const EVENTS = [CHANGE, "hashchange", "popstate"];

function subscribe(onChange: () => void) {
  for (const type of EVENTS) window.addEventListener(type, onChange);
  return () => {
    for (const type of EVENTS) window.removeEventListener(type, onChange);
  };
}

export const currentLayer = () => parseLayer(window.location.hash);

/** The URL hash is the only source of truth for the depth. */
export function useLayer() {
  return useSyncExternalStore(subscribe, currentLayer, () => 1);
}

export function goToLayer(depth: number) {
  const target = clampLayer(depth);
  if (target === currentLayer()) return;
  const { pathname, search } = window.location;
  window.history.pushState(null, "", target === 1 ? pathname + search : `#layer-${target}`);
  window.dispatchEvent(new Event(CHANGE));
}
