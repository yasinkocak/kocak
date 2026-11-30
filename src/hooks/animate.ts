/**
 * Runs `draw` on animation frames, at most once per `interval` milliseconds.
 * Browsers pause animation frames in hidden tabs. With reduced motion enabled
 * only `stillFrames` frames are drawn, producing a static image.
 */
export function animate(draw: () => void, { interval = 0, stillFrames = 1 } = {}) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    for (let i = 0; i < stillFrames; i++) draw();
    return () => {};
  }

  let frame = 0;
  let last = -Infinity;
  const tick = (now: number) => {
    if (now - last >= interval) {
      last = now;
      draw();
    }
    frame = requestAnimationFrame(tick);
  };
  frame = requestAnimationFrame(tick);

  return () => cancelAnimationFrame(frame);
}
