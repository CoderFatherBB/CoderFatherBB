"use client";

import { memo, useEffect, useRef } from "react";
import { discoveryZones, type Point } from "./portfolioGameData";

export const mapWidth = 1490;
export const mapHeight = 720;
function river(x: number) { return 355 + 54 * Math.sin(x / 163); }
function relief(x: number, y: number) {
  const bank = Math.max(0, Math.min(1, (Math.abs(y - river(x)) - 36) / 65));
  return bank * (20 + 14 * Math.sin(x / 100) + 13 * Math.cos(y / 76));
}
export function project({ x, y }: Point) {
  return { x: 26 + x + (720 - y) * .21, y: 88 + y * .8 - relief(x, y) };
}
const bridgeX = [260, 575, 1080];
function AsciiWorld() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const scale = Math.min(window.devicePixelRatio, 2);
    canvas.width = mapWidth * scale;
    canvas.height = mapHeight * scale;
    ctx.scale(scale, scale);
    ctx.font = "bold 11px monospace";
    for (let y = 0; y <= 720; y += 10) {
      for (let x = 0; x <= 1280; x += 8) {
        const { x: u, y: v } = project({ x, y });
        const noise = Math.abs(Math.sin(x * 1.73 + y * 7.13) * 43758) % 1;
        const shore = Math.abs(y - river(x));
        const bridge = bridgeX.some(b => Math.abs(x - b) < 17);
        const high = relief(x, y);
        let glyph = noise < .18 ? "'" : ".";
        let color = high > 32 ? "#79b095" : "#417a70";
        if (shore < 38) {
          glyph = bridge ? "=" : noise > .48 ? "~" : "-";
          color = bridge ? "#e3b97e" : noise > .7 ? "#76d0dc" : "#377f9f";
        } else if (shore < 52 || bridge || Math.abs(y - 160) < 12 || Math.abs(y - 550) < 12) {
          glyph = ":"; color = "#be9b75";
        } else if (high > 30 && noise > .91 && !discoveryZones.some(z => Math.hypot(z.position.x-x,z.position.y-y)<78)) {
          ctx.fillStyle = "#99755f";
          ctx.fillText("|", u, v);
          ctx.fillStyle = "#6bb699";
          ctx.fillText("/^\\", u-7, v-5);
          ctx.fillText("^", u, v-11);
          continue;
        }
        ctx.fillStyle = color;
        ctx.fillText(glyph, u, v);
        if (y === 720 || x === 1280) {
          ctx.fillStyle = "#385763";
          for (let d = 8; d <= 32; d += 8) ctx.fillText(d === 32 ? "_" : ":", u, v+d);
        }
      }
    }
  }, []);
  return <canvas ref={ref} aria-hidden="true" style={{position:"absolute", width:mapWidth, height:mapHeight, pointerEvents:"none"}} />;
}
export default memo(AsciiWorld);
