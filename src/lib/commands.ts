import { MAX_LAYER, clampLayer, getLayer, layerLabel } from "@/lib/layer";

export type CommandResult = {
  lines: string[];
  /** Depth to travel to. */
  layer?: number;
  action?: "clear" | "exit";
};

const HELP = [
  "help          this list",
  "whoami        identify the observer",
  "scan          look at the layers below",
  "descend [n]   go one layer down, or to layer n",
  "ascend        go one layer up",
  "sudo          request elevated access",
  "clear         wipe the screen",
  "exit          close the terminal",
];

export function runCommand(input: string, depth: number): CommandResult {
  const [name = "", argument] = input.trim().toLowerCase().split(/\s+/);

  switch (name) {
    case "":
      return { lines: [] };
    case "help":
      return { lines: HELP };
    case "whoami":
      return { lines: [`visitor@kocak.io — unauthenticated observer at layer ${layerLabel(depth)}`] };
    case "scan": {
      const below = [1, 2, 3].map((step) => depth + step).filter((n) => n <= MAX_LAYER);
      return {
        lines: below.length
          ? below.map((n) => `layer ${layerLabel(n)}  ${getLayer(n).title}`)
          : ["nothing below. you found the floor of ∞."],
      };
    }
    case "descend": {
      if (argument !== undefined && !/^\d+$/.test(argument)) {
        return { lines: [`descend: not a layer number: ${argument}`] };
      }
      const target = clampLayer(argument === undefined ? depth + 1 : Number(argument));
      return { lines: [`descending to layer ${layerLabel(target)} …`], layer: target };
    }
    case "ascend":
      return depth === 1
        ? { lines: ["already at the surface."] }
        : { lines: [`ascending to layer ${layerLabel(depth - 1)} …`], layer: depth - 1 };
    case "sudo":
      return { lines: ["permission denied: this incident has been archived."] };
    case "clear":
      return { lines: [], action: "clear" };
    case "exit":
      return { lines: [], action: "exit" };
    default:
      return { lines: [`command not found: ${name} (try 'help')`] };
  }
}
