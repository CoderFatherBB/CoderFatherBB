"use client";

import Scout from "./Scout";
import Terrain from "./Terrain";
import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowDown, Gamepad2, MousePointer2, RotateCcw } from "lucide-react";

const PortfolioGame = dynamic(() => import("./PortfolioGame"));
const expressions = ["Hello, explorer.", "Ready when you are.", "Follow me into the lab."];

function Builder({ name }: { name: string }) {
  return <span aria-hidden="true" className="builder"><MousePointer2 size={18} fill="currentColor" /><b>{name}</b></span>;
}

export default function StudioHero() {
  const [building, setBuilding] = useState(true);
  const [run, setRun] = useState(0);
  const [look, setLook] = useState(0);
  const [greeting, setGreeting] = useState(0);
  const [waving, setWaving] = useState(false);
  const [gameOpen, setGameOpen] = useState(false);
  const [gameLoaded, setGameLoaded] = useState(false);
  const launch = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!building) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const timer = window.setTimeout(() => setBuilding(false), reduced.matches ? 0 : 3500);
    const skip = (event: KeyboardEvent) => { if (event.key === "Escape") setBuilding(false); };
    window.addEventListener("keydown", skip);
    return () => { clearTimeout(timer); window.removeEventListener("keydown", skip); };
  }, [building, run]);
  useEffect(() => {
    if (!waving) return;
    const timer = window.setTimeout(() => setWaving(false), 1200);
    return () => clearTimeout(timer);
  }, [waving]);
  const closeGame = useCallback(() => {
    setGameOpen(false);
    launch.current?.focus({ preventScroll: true });
  }, []);

  return <>
    <div key={run} className="field-hero field-wrap studio-hero" data-building={building}>
      <div className="hero-copy">
        <p className="field-label hero-label"><span /> Applied AI engineer</p>
        <div className="hero-name build-target"><Builder name="Type" /><h1>Bhavin<br />Baldota<span>.</span></h1></div>
        <p className="hero-statement">I teach machines to <em>read, see, and listen.</em></p>
        <p className="hero-description">I build multi-agent systems at <strong>Persistent Systems</strong>. My work spans conversational analytics, computer vision, and audio perception.</p>
        <div className="hero-actions build-target">
          <Builder name="Link" />
          <button ref={launch} className="field-primary" onClick={() => { setBuilding(false); setGameLoaded(true); setGameOpen(true); }}>
            <Gamepad2 size={18} aria-hidden /> Play my portfolio
          </button>
          <a className="field-text-link" href="#about">About me <ArrowDown size={15} aria-hidden /></a>
        </div>
      </div>
      <figure className="scout-console">
        <div className="console-head"><span><i /> Scout</span><small>ASCII companion</small></div>
        <div className="scout-viewport build-target">
          <Terrain />
          <Builder name="Draw" />
          <button type="button" className="scout-button" aria-label="Wave to Scout"
            onPointerMove={(event) => {
              const bounds = event.currentTarget.getBoundingClientRect();
              const x = (event.clientX - bounds.left) / bounds.width;
              setLook(x < .43 ? -1 : x > .57 ? 1 : 0);
            }}
            onPointerLeave={() => setLook(0)}
            onClick={() => { setGreeting((value) => (value + 1) % expressions.length); setWaving(true); }}>
            <Scout look={look} wave={waving} interactive />
          </button>
          <span className="scout-speech" aria-live="polite">{expressions[greeting]}</span>
        </div>
        <figcaption><span>Brush the letters · Tap to wave</span><button type="button" onClick={() => {
          if (building) setBuilding(false);
          else { window.dispatchEvent(new Event("replay-portfolio-build")); setRun((value) => value + 1); setBuilding(true); }
        }}><RotateCcw size={13} aria-hidden />{building ? "Skip build" : "Replay build"}</button></figcaption>
      </figure>
    </div>
    {gameLoaded && <PortfolioGame isOpen={gameOpen} onClose={closeGame} />}
  </>;
}
