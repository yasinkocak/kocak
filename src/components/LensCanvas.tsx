"use client";

import { useEffect, useRef } from "react";
import { animate } from "@/hooks/animate";
import { usePointer } from "@/hooks/usePointer";

const MAX_PIXEL_RATIO = 1.5;
/** Seconds a click shockwave stays visible. */
const SHOCK_LIFETIME = 1.4;

const VERTEX = `
attribute vec2 position;
void main() { gl_Position = vec4(position, 0.0, 1.0); }
`;

// All positions are in CSS pixels with the origin in the top left corner.
const FRAGMENT = `
precision highp float;
uniform vec2 size;
uniform float ratio;
uniform float time;
uniform vec3 portal;   // centre and radius
uniform vec2 pointer;
uniform vec3 shock;    // centre and age in seconds
uniform vec3 accent;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }

vec2 bend(vec2 p, vec2 centre, float radius) {
  vec2 d = p - centre;
  float r = max(length(d), 1.0);
  return -(d / r) * radius * radius / max(r, radius * 0.8);
}

void main() {
  vec2 p = vec2(gl_FragCoord.x, size.y * ratio - gl_FragCoord.y) / ratio;
  vec2 q = p + bend(p, portal.xy, portal.z * 0.85) + bend(p, pointer, 34.0);

  float wave = 0.0;
  if (shock.z < ${SHOCK_LIFETIME.toFixed(1)}) {
    vec2 d = p - shock.xy;
    float r = max(length(d), 1.0);
    float front = (r - shock.z * 700.0) / 45.0;
    wave = exp(-front * front) * (1.0 - shock.z / ${SHOCK_LIFETIME.toFixed(1)});
    q -= (d / r) * wave * 30.0;
  }

  vec2 cell = mod(q, 64.0);
  vec2 line = 1.0 - smoothstep(0.5, 1.5, abs(cell - 0.5) * 1.5);
  float grid = max(line.x, line.y);
  float near = exp(-max(length(p - portal.xy) - portal.z, 0.0) / max(portal.z, 1.0));

  vec2 id = floor(q / 28.0);
  vec2 spot = vec2(hash(id + 1.0), hash(id + 2.0)) * 20.0 + 4.0;
  float star = step(0.93, hash(id)) * (1.0 - smoothstep(0.4, 1.4, length(mod(q, 28.0) - spot)));
  star *= 0.18 + 0.12 * sin(time * 1.5 + hash(id + 3.0) * 6.28);

  float alpha = grid * (0.02 + 0.1 * near + 0.35 * wave) + star + wave * 0.04;
  vec3 colour = mix(vec3(1.0), accent, clamp(near + wave, 0.0, 1.0));
  gl_FragColor = vec4(colour * alpha, alpha);
}
`;

const rgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);

function createProgram(gl: WebGLRenderingContext) {
  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, VERTEX],
    [gl.FRAGMENT_SHADER, FRAGMENT],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  return gl.getProgramParameter(program, gl.LINK_STATUS) ? program : null;
}

/** Background grid and stars, bent around the O and the cursor. */
export default function LensCanvas({ accent }: { accent: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const colour = useRef(accent);
  const pointer = useRef({ x: -1000, y: -1000 });
  const redraw = useRef(() => {});

  usePointer(({ clientX, clientY }) => {
    pointer.current = { x: clientX, y: clientY };
  });

  useEffect(() => {
    colour.current = accent;
    redraw.current();
  }, [accent]);

  useEffect(() => {
    const canvas = ref.current;
    const gl = canvas?.getContext("webgl");
    const program = gl && createProgram(gl);
    if (!canvas || !gl || !program) return;

    gl.useProgram(program);
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    // One triangle that covers the viewport.
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const position = gl.getAttribLocation(program, "position");
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

    const uniform = (name: string) => gl.getUniformLocation(program, name);
    const uniforms = {
      size: uniform("size"),
      ratio: uniform("ratio"),
      time: uniform("time"),
      portal: uniform("portal"),
      pointer: uniform("pointer"),
      shock: uniform("shock"),
      accent: uniform("accent"),
    };
    const shock = { x: 0, y: 0, start: -Infinity };

    const draw = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      const ratio = Math.min(window.devicePixelRatio, MAX_PIXEL_RATIO);
      const pixelWidth = Math.round(width * ratio);
      const pixelHeight = Math.round(height * ratio);
      if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
        canvas.width = pixelWidth;
        canvas.height = pixelHeight;
        gl.viewport(0, 0, pixelWidth, pixelHeight);
      }

      const portal = document.querySelector(".portal-letter-container")?.getBoundingClientRect();
      const now = performance.now() / 1000;
      gl.uniform2f(uniforms.size, width, height);
      gl.uniform1f(uniforms.ratio, ratio);
      gl.uniform1f(uniforms.time, now);
      if (portal) {
        gl.uniform3f(uniforms.portal, portal.x + portal.width / 2, portal.y + portal.height / 2, portal.width / 2);
      }
      gl.uniform2f(uniforms.pointer, pointer.current.x, pointer.current.y);
      gl.uniform3f(uniforms.shock, shock.x, shock.y, Math.min(now - shock.start, SHOCK_LIFETIME));
      gl.uniform3fv(uniforms.accent, rgb(colour.current));
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const onPointerDown = (event: PointerEvent) => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      Object.assign(shock, { x: event.clientX, y: event.clientY, start: performance.now() / 1000 });
    };
    const onContextLost = () => {
      delete document.documentElement.dataset.lens;
      canvas.hidden = true;
    };

    redraw.current = draw;
    document.documentElement.dataset.lens = "on";
    window.addEventListener("resize", draw);
    window.addEventListener("pointerdown", onPointerDown);
    canvas.addEventListener("webglcontextlost", onContextLost);
    const stop = animate(draw);

    return () => {
      stop();
      redraw.current = () => {};
      delete document.documentElement.dataset.lens;
      window.removeEventListener("resize", draw);
      window.removeEventListener("pointerdown", onPointerDown);
      canvas.removeEventListener("webglcontextlost", onContextLost);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
    };
  }, []);

  return <canvas ref={ref} className="lens-canvas" />;
}
