"use client";

import { useEffect, useRef } from "react";
import { MousePointer2 } from "lucide-react";

/** The content stays available before hydration and when motion is disabled. */
export default function SwarmLayer({ tool = "Compose" }: { tool?: string }) {
  const layer = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const host = layer.current?.parentElement;
    if (!host) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let startedAt = 0;
    let entryTop = 0;
    function finish() {
      cancelAnimationFrame(frame);
      host?.removeAttribute("data-assembling");
      host?.style.removeProperty("--built");
      host?.style.removeProperty("--cursor-y");
    }
    function draw(now: number) {
      if (!host || motion.matches || document.hidden) { finish(); return; }
      const distance = Math.max(0, entryTop - host.getBoundingClientRect().top);
      const progress = Math.min(1, (now - startedAt) / 1650 + distance / Math.max(360, window.innerHeight * .85));
      host.style.setProperty("--built", (progress * 100).toFixed(1) + "%");
      host.style.setProperty("--cursor-y", (12 + Math.sin(progress * Math.PI) * 58).toFixed(1) + "%");
      if (progress < 1) frame = requestAnimationFrame(draw);
      else finish();
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      if (motion.matches) return;
      startedAt = performance.now();
      entryTop = entry.boundingClientRect.top;
      host.setAttribute("data-assembling", "");
      frame = requestAnimationFrame(draw);
    }, { rootMargin: "0px 0px -5% 0px" });
    function replay() {
      if (!host) return;
      finish();
      observer.disconnect();
      observer.observe(host);
    }
    observer.observe(host);
    window.addEventListener("replay-portfolio-build", replay);
    const onMotionChange = () => { if (motion.matches) finish(); };
    motion.addEventListener("change", onMotionChange);
    return () => {
      observer.disconnect();
      window.removeEventListener("replay-portfolio-build", replay);
      motion.removeEventListener("change", onMotionChange);
      finish();
    };
  }, []);
  return <span className="swarm-layer" ref={layer} aria-hidden="true">
    <span className="swarm-wire" />
    <span className="scroll-agent frame-agent"><MousePointer2 size={14} />Frame</span>
    <span className="scroll-agent content-agent"><MousePointer2 size={14} />{tool}</span>
  </span>;
}
