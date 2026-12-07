"use client";

import { useEffect, useRef } from "react";

/** A continuous wireframe landscape shared by Scout's home and walkable map. */
export default function Terrain() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    function paint() {
      if (!canvas || !ctx) return;
      const w = canvas.clientWidth, h = canvas.clientHeight;
      const scale = Math.min(devicePixelRatio || 1, 2);
      canvas.width = w * scale;
      canvas.height = h * scale;
      ctx.scale(scale, scale);
      const palette = getComputedStyle(canvas);
      const ice = palette.getPropertyValue("--ice").trim();
      const sky = palette.getPropertyValue("--sky").trim();
      const ridge = (t: number, z: number) => {
        const peak = .20 * Math.exp(-((t - .17 - z * .12) ** 2) / .014)
          + .26 * Math.exp(-((t - .82 + z * .10) ** 2) / .028);
        return h * (.65 + z * .39 - peak - .038 * Math.sin(15 * t + z * 3) - .024 * Math.cos(27 * t + z * 6));
      };
      ctx.lineWidth = .9;
      for (let row = 0; row < 40; row++) {
        const z = row / 39;
        ctx.beginPath();
        for (let col = 0; col <= 160; col++) {
          const x = col / 160;
          if (!col) ctx.moveTo(0, ridge(0,z));
          else ctx.lineTo(x*w,ridge(x,z));
        }
        ctx.strokeStyle = row < 16 ? sky : ice;
        ctx.globalAlpha = .18 + .30 * (1-z);
        ctx.stroke();
      }
      ctx.globalAlpha = .75;
      ctx.fillStyle = ice;
      for (let star = 1; star < 75; star++) {
        const x = (star * .618034) % 1, y = (star * .414214) % 1;
        ctx.fillRect(x*w,y*h*.52,star%7 ? 1 : 2,1);
      }
    }
    const observer = new ResizeObserver(paint);
    observer.observe(canvas);
    const themeObserver = new MutationObserver(paint);
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    return () => { observer.disconnect(); themeObserver.disconnect(); };
  }, []);
  return <canvas className="scout-terrain" ref={ref} aria-hidden="true" />;
}
