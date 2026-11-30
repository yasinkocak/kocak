import { useEffect, useEffectEvent } from "react";

export type Pointer = {
  /** Cursor position in viewport pixels. */
  clientX: number;
  clientY: number;
  /** Cursor position relative to the viewport centre, from -0.5 to 0.5. */
  x: number;
  y: number;
};

/** Calls `onMove` for every mouse move without re-rendering the component. */
export function usePointer(onMove: (pointer: Pointer) => void) {
  const handleMove = useEffectEvent(onMove);

  useEffect(() => {
    const listener = ({ clientX, clientY }: MouseEvent) =>
      handleMove({
        clientX,
        clientY,
        x: clientX / window.innerWidth - 0.5,
        y: clientY / window.innerHeight - 0.5,
      });

    window.addEventListener("mousemove", listener);
    return () => window.removeEventListener("mousemove", listener);
  }, []);
}
