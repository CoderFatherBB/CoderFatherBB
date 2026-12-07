"use client";

import { memo, useEffect, useRef } from "react";
import { portrait } from "@/lib/portrait";

const ramp = ".:;-~=+*ioxO0#%@";
const cells = portrait.flatMap((row, y) => Array.from(row, (glyph, x) => ({
  x, y, glyph, tone: ramp.indexOf(glyph),
})).filter((cell) => cell.tone >= 0));
const columns = Math.max(...portrait.map((row) => row.length));
const miniature = portrait.slice(2, 47).filter((_, y) => y % 2 === 0)
  .map((row) => Array.from(row.padEnd(columns)).filter((_, x) => x % 2 === 0).join("")).join("\n");

function Scout({ interactive = false }: { interactive?: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    const button = canvas?.closest("button");
    if (!canvas || !ctx || !button) return;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const offsets = new Float32Array(cells.length * 2);
    const colors = Array.from(ramp, (_, i) => {
      const t = i / (ramp.length - 1);
      return `rgb(${48 + Math.round(181*t)},${87 + Math.round(158*t)},${122 + Math.round(133*t)})`;
    });
    let pointer: { x: number; y: number } | null = null;
    let frame = 0;
    function render() {
      if (!canvas || !ctx) return;
      frame = 0;
      const width = canvas.clientWidth, height = canvas.clientHeight;
      const cellW = width / columns, cellH = height / portrait.length;
      const radius = width * .13;
      ctx.clearRect(0, 0, width, height);
      ctx.font = `600 ${cellH}px monospace`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      let settling = false;
      cells.forEach(({ x, y, glyph, tone }, i) => {
        const cx = (x + .5) * cellW, cy = (y + .5) * cellH;
        const dx = pointer ? cx - pointer.x : 0, dy = pointer ? cy - pointer.y : 0;
        const distance = Math.hypot(dx, dy);
        const repel = pointer ? Math.max(0, radius - distance) / Math.max(1, distance) : 0;
        const targetX = dx * repel, targetY = dy * repel;
        const ox = i * 2, oy = ox + 1;
        offsets[ox] += (targetX - offsets[ox]) * .24;
        offsets[oy] += (targetY - offsets[oy]) * .24;
        if (Math.abs(targetX - offsets[ox]) + Math.abs(targetY - offsets[oy]) > .12) settling = true;
        ctx.fillStyle = colors[tone];
        ctx.fillText(glyph, cx + offsets[ox], cy + offsets[oy]);
      });
      if (settling) schedule();
    }
    function schedule() { if (!frame) frame = requestAnimationFrame(render); }
    function reset() { pointer = null; if (motion.matches) offsets.fill(0); schedule(); }
    function move(event: PointerEvent) {
      if (!canvas || motion.matches) return;
      const rect = canvas.getBoundingClientRect();
      pointer = { x: event.clientX - rect.left, y: event.clientY - rect.top };
      schedule();
    }
    const observer = new ResizeObserver(() => {
      const scale = Math.min(devicePixelRatio || 1, 2);
      canvas.width = Math.round(canvas.clientWidth * scale);
      canvas.height = Math.round(canvas.clientHeight * scale);
      ctx.setTransform(scale, 0, 0, scale, 0, 0);
      schedule();
    });
    observer.observe(canvas);
    button.addEventListener("pointermove", move);
    button.addEventListener("pointerleave", reset);
    button.addEventListener("pointercancel", reset);
    motion.addEventListener("change", reset);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      button.removeEventListener("pointermove", move);
      button.removeEventListener("pointerleave", reset);
      button.removeEventListener("pointercancel", reset);
      motion.removeEventListener("change", reset);
    };
  }, [interactive]);
  return interactive
    ? <canvas ref={canvasRef} className="ascii-portrait" role="img" aria-label="Bhavin’s portrait rendered in blue ASCII characters" />
    : <pre className="scout-glyphs" aria-hidden="true">{miniature}</pre>;
}
export default memo(Scout);
