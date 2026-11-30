"use client";

import { useEffect, useRef } from "react";
import { animate } from "@/hooks/animate";

const SIZE = 300;
const PARTICLE_COUNT = 65;

/** The "O": rotating HUD rings around a particle vortex. */
export default function Portal({ onOpen }: { onOpen: () => void }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const ctx = ref.current?.getContext("2d");
    if (!ctx) return;

    const particles = Array.from({ length: PARTICLE_COUNT }, () => ({
      radius: Math.random() * 120 + 10,
      angle: Math.random() * Math.PI * 2,
      speed: 0.015 + Math.random() * 0.035,
      size: Math.random() * 2 + 0.8,
      color: Math.random() > 0.4 ? "#00f0ff" : "#9d4edd",
    }));

    return animate(
      () => {
        // The shadow also applies to this trail fill and gives the core its colour.
        ctx.shadowColor = "#9d4edd";
        ctx.fillStyle = "rgba(2, 2, 8, 0.28)";
        ctx.fillRect(0, 0, SIZE, SIZE);

        for (const particle of particles) {
          particle.angle += particle.speed;
          particle.radius -= 0.35;
          if (particle.radius < 5) particle.radius = 130;

          ctx.beginPath();
          ctx.arc(
            SIZE / 2 + Math.cos(particle.angle) * particle.radius,
            SIZE / 2 + Math.sin(particle.angle) * particle.radius,
            particle.size,
            0,
            Math.PI * 2,
          );
          ctx.fillStyle = particle.color;
          ctx.shadowBlur = 8;
          ctx.shadowColor = particle.color;
          ctx.fill();
        }
      },
      { stillFrames: 30 },
    );
  }, []);

  return (
    <div
      className="portal-letter-container"
      role="button"
      tabIndex={0}
      aria-label="O — open layer 02"
      title="Click to plunge into stratum 02 (2027 Quantum Nexus)"
      onClick={onOpen}
      onKeyDown={(event) => {
        if (event.key !== "Enter") return;
        // Otherwise the same keypress activates the close button that receives focus.
        event.preventDefault();
        onOpen();
      }}
    >
      <div className="hud-ring-1" />
      <div className="hud-ring-2" />
      <div className="hud-ring-3" />
      <div className="portal-aperture-label hud-mono pointer-events-none absolute -top-3 whitespace-nowrap left-1/2 -translate-x-1/2 text-[7px] tracking-widest text-[#ffb703]/80">
        [ 360° APERTURE ]
      </div>
      <div className="portal-donut-body flex items-center justify-center">
        <div className="nested-horizon">
          <canvas ref={ref} className="portal-canvas-bg" width={SIZE} height={SIZE} />
          <div className="recursive-circle h-28 w-28 max-sm:h-16 max-sm:w-16 short:h-16 short:w-16 border-[#9d4edd]/40" />
          <div className="recursive-circle h-20 w-20 max-sm:h-11 max-sm:w-11 short:h-11 short:w-11 border-dashed border-[#ffb703]/60" />
          <div className="recursive-circle h-12 w-12 max-sm:h-7 max-sm:w-7 short:h-7 short:w-7 border-[#c77dff]/70" />
          <div className="relative z-10 flex flex-col items-center justify-center">
            <span className="whitespace-nowrap font-mono text-[9px] max-sm:text-[7px] short:text-[7px] font-extrabold tracking-tighter text-[#ffb703] [filter:drop-shadow(0_4px_3px_rgb(0_0_0/0.07))_drop-shadow(0_2px_2px_rgb(0_0_0/0.06))]">
              ANNO 2027
            </span>
            <span className="font-mono text-[6px] max-sm:text-[5px] short:text-[5px] font-semibold tracking-widest text-[#c77dff]">
              PORTAL.EXE
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
