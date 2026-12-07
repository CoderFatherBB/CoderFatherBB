"use client";

import { useEffect, useRef } from "react";

export default function Scout({ look, wave, interactive = false }: { look: number; wave: boolean; interactive?: boolean }) {
  const artwork = useRef<HTMLPreElement>(null);
  useEffect(() => {
    const pre = artwork.current;
    const button = pre?.closest("button");
    if (!interactive || !pre || !button) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let pointer: { x: number; y: number } | null = null;
    let displaced = new Set<HTMLElement>();

    function reset() {
      pointer = null;
      cancelAnimationFrame(frame);
      frame = 0;
      displaced.forEach((glyph) => glyph.style.removeProperty("transform"));
      displaced.clear();
    }
    function draw() {
      frame = 0;
      if (!pre || !pointer || motion.matches) { reset(); return; }
      const bounds = pre.getBoundingClientRect();
      const cells = pre.querySelectorAll<HTMLElement>("[data-col]");
      if (!cells.length) return;
      const size = cells[0].getBoundingClientRect();
      const radius = size.height * 4;
      const next = new Set<HTMLElement>();
      for (const cell of cells) {
        const dx = bounds.left + (Number(cell.dataset.col) + .5) * size.width - pointer.x;
        const dy = bounds.top + (Number(cell.dataset.row) + .5) * size.height - pointer.y;
        const distance = Math.hypot(dx, dy);
        if (distance >= radius) continue;
        const offset = (radius - distance) * .84;
        const angle = Math.atan2(dy, dx);
        cell.style.transform = `translate(${Math.cos(angle) * offset}px,${Math.sin(angle) * offset}px)`;
        next.add(cell);
      }
      displaced.forEach((cell) => { if (!next.has(cell)) cell.style.removeProperty("transform"); });
      displaced = next;
    }
    function track(event: PointerEvent) {
      if (motion.matches) return;
      pointer = { x: event.clientX, y: event.clientY };
      if (!frame) frame = requestAnimationFrame(draw);
    }
    button.addEventListener("pointermove", track);
    button.addEventListener("pointerleave", reset);
    button.addEventListener("pointercancel", reset);
    motion.addEventListener("change", reset);
    return () => {
      reset();
      button.removeEventListener("pointermove", track);
      button.removeEventListener("pointerleave", reset);
      button.removeEventListener("pointercancel", reset);
      motion.removeEventListener("change", reset);
    };
  }, [interactive]);
  const eyes = wave ? "^  ^" : ["<  <", "o  o", ">  >"][look + 1];
  const shell = [
    "                  .::.                 ",
    "                  :##:                 ",
    "                   ||                  ",
    "            _______||_______           ",
    "         .-##################-.        ",
    "       .'##++==============++##'.      ",
    "      /##+'                  '+##\\     ",
    "     |##|   .----------------. |##|    ",
    "     |##|  /                  \\|##|    ",
    "     |##| |                    |##|    ",
    "     |##| |                    |##|    ",
    "     |##|  \\__________________/|##|    ",
    "      \\##+.                  .+##/     ",
    "       '+###++============++###+'      ",
    "         '-##################-'        ",
    "             _/++======++\\_            ",
    wave ? "     \\|/  .-'##|  B / B |##'-.         " : "        .-'####|  B / B |####'-.       ",
    wave ? "      '---'  |##|--------|##|  ':.     " : "      .:'   |##|--------|##|   ':.     ",
    "      '::'   |##+ .::::. +##|   '::'   ",
    "              '+##########+'           ",
    "               /##/    \\##\\            ",
    "             _/##/      \\##\\_          ",
    "            (____)      (____)         ",
  ];
  shell[9] = "     |##| |       " + eyes + "         |##|    ";
  shell[10] = "     |##| |        " + (wave ? "\\__/" : " -- ") + "        |##|    ";
  return <pre ref={artwork} aria-hidden="true" className="scout-glyphs">{shell.map((line, index) => (
    <span key={index} className={index === 9 || index === 10 ? "scout-face" : undefined}>{interactive ? Array.from(line, (glyph, col) => glyph === " " ? " " : <i key={col} data-col={col} data-row={index}>{glyph}</i>) : line}{"\n"}</span>
  ))}</pre>;
}
