"use client";

import { useEffect, useRef } from "react";
import { animate } from "@/hooks/animate";

/** Procedural film grain over the whole viewport. */
export default function GrainCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const draw = () => {
      const { width, height } = canvas;
      if (width === 0 || height === 0) return;
      const image = ctx.createImageData(width, height);
      const pixels = new Uint32Array(image.data.buffer);

      for (let i = 0; i < pixels.length; i += 3) {
        if (Math.random() < 0.22) {
          const value = (Math.random() * 255) | 0;
          pixels[i] = (255 << 24) | (value << 16) | (value << 8) | value;
        }
      }
      ctx.putImageData(image, 0, 0);
    };

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      draw();
    };
    resize();
    window.addEventListener("resize", resize);
    const stop = animate(draw, { interval: 65 });

    return () => {
      stop();
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={ref} className="grain-layer" aria-hidden />;
}
