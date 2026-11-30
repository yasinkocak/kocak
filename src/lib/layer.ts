export const MAX_LAYER = Number.MAX_SAFE_INTEGER;

export type Ring = {
  /** Diameter in pixels within a 224px square. */
  size: number;
  style: "solid" | "dashed" | "dotted";
  color: string;
  /** Seconds per rotation. */
  duration: number;
  reverse: boolean;
};

export type Layer = {
  depth: number;
  label: string;
  accent: string;
  secondary: string;
  rings: Ring[];
  status: string;
  title: string;
  log: string;
  harmonic: string;
  carrier: string;
  latency: string;
};

export function clampLayer(depth: number) {
  return Number.isNaN(depth) ? 1 : Math.min(Math.max(Math.trunc(depth), 1), MAX_LAYER);
}

/** Reads `#layer-42`; anything else is layer 1. */
export function parseLayer(hash: string) {
  const match = /^#layer-(\d+)$/.exec(hash);
  return match ? clampLayer(Number(match[1])) : 1;
}

export const layerLabel = (depth: number) => String(depth).padStart(2, "0");

/** mulberry32: the same depth always produces the same layer. */
function random(seed: number) {
  let state = (seed % 2 ** 32 ^ Math.floor(seed / 2 ** 32)) >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), state | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 2 ** 32;
  };
}

const PALETTE = ["#00f0ff", "#9d4edd", "#ffb703", "#c77dff", "#38ef7d", "#ff4d8d", "#5b8cff"];
const STATUSES = ["APERTURE SYNCHRONIZED", "STRATUM LOCK ACQUIRED", "ECHO FIELD STABILIZED", "PHASE DRIFT CONTAINED"];
const SUBJECTS = ["RECURSIVE", "PHANTOM", "INVERTED", "DORMANT", "FRACTAL", "SILENT", "MIRRORED", "ORPHANED"];
const OBJECTS = ["ECHOES", "ARCHIVE", "HORIZON", "LATTICE", "SIGNAL", "KERNEL", "MEMORY", "VECTOR"];
const OPENINGS = [
  "A checksum from the layer above arrives",
  "The archive index repeats itself",
  "An unsigned process keeps writing",
  "The portal's reflection answers",
  "A timestamp from 1994 surfaces",
  "Every glyph casts a second shadow",
];
const ENDINGS = [
  "before it was ever sent.",
  "with one entry nobody remembers adding.",
  "to a disk that was never mounted.",
  "half a cycle out of phase.",
  "and refuses to be garbage collected.",
  "in a base no observer can parse.",
];
const CARRIERS = ["QUANTUM_ENTANGLED_IPV9", "TACHYON_LOOPBACK", "NEUTRINO_BUS_7", "DARK_FIBRE_NULL"];

export function getLayer(depth: number): Layer {
  const next = random(depth);
  const pick = <T,>(items: T[]) => items[Math.floor(next() * items.length)];

  const accent = pick(PALETTE);
  const secondary = pick(PALETTE.filter((color) => color !== accent));
  const count = 3 + Math.floor(next() * 3);
  const rings = Array.from({ length: count }, (_, i): Ring => ({
    size: Math.round(192 - (i * 128) / (count - 1)),
    style: pick(["solid", "dashed", "dotted"]),
    color: i % 2 === 0 ? accent : secondary,
    duration: Math.round(6 + next() * 18),
    reverse: next() > 0.5,
  }));

  const layer: Layer = {
    depth,
    label: layerLabel(depth),
    accent,
    secondary,
    rings,
    status: `HYPER-DIMENSIONAL ${pick(STATUSES)}`,
    title: `${pick(SUBJECTS)} ${pick(OBJECTS)}: 0x${Math.floor(next() * 0xffff).toString(16).padStart(4, "0").toUpperCase()}`,
    log: `${pick(OPENINGS)} ${pick(ENDINGS)}`,
    harmonic: `#${String(Math.floor(next() * 10000)).padStart(4, "0")}`,
    carrier: pick(CARRIERS),
    latency: `${(next() * 0.01).toFixed(4)}ms`,
  };

  // Layer 02 is the one from the original design.
  if (depth !== 2) return layer;
  return {
    ...layer,
    accent: "#00f0ff",
    secondary: "#9d4edd",
    rings: [
      { size: 192, style: "dashed", color: "#22d3ee", duration: 16, reverse: false },
      { size: 144, style: "solid", color: "#9d4edd", duration: 10, reverse: true },
      { size: 96, style: "solid", color: "#ffffff", duration: 20, reverse: false },
    ],
    status: "HYPER-DIMENSIONAL APERTURE SYNCHRONIZED",
    title: "RECURSIVE ECHOES: 1994 → 2027 → ∞",
    harmonic: "#0294",
    carrier: "QUANTUM_ENTANGLED_IPV9",
    latency: "0.0004ms",
  };
}
